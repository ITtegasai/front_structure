import React, { PureComponent } from 'react';
import { isMobile } from 'react-device-detect';
import PT from 'prop-types';

import Tree from './d3tree';
import StructureTable from './StructureTable';
import StructureToolbar from './StructureToolbar';
import StructureNodeSVG from './StructureNodeSVG/StructureNodeSVG';

const getConfig = orientation => {
    let nodeSize;

    if (orientation === 'vertical') {
        nodeSize = {
            y: 110,
            x: 310
        };
    } else {
        nodeSize = {
            y: 310,
            x: 120
        };
    }

    return {
        nodeSize,
        nodeSvgShape: {
            shape: 'none',
            shapeProps: {
                width: 0,
                height: 0,
                fill: 'white'
            }
        },
        styles: {
            links: {
                stroke: '#d9dcdf',
                strokeWidth: 1
            }
        },
        nodeSvgSize: {
            width: 120,
            height: 172,
            x: -60,
            y: orientation === 'vertical' ? 20 : -86
        }
    }
};

class StructureTree extends PureComponent {
    state = {
        translate: {
            x: 0,
            y: 0
        },
        key: 0,
        showTree: false,
        showTree: !isMobile // !isMobile && !isSafari
    }

    componentDidMount() {
        this.centerTree();
    }

    componentDidUpdate(prevProps) {
        const { structureView } = this.props;

        if (prevProps.structureView !== structureView) {
            this.centerTree();
        }
    }

    centerTree = () => {
        const { structureView } = this.props;

        const dimensions = this.treeContainer.getBoundingClientRect();

        this.setState({
            translate: {
                x: dimensions.width / 2,
                y: dimensions.height / 2
            },
            key: `${structureView}${Math.random().toString()}`
        });
    }

    formatData = (nodeData, i) => {
        if (!i && !nodeData.childs.length) {
            return {
                ...nodeData,
                children: []
            };
        }

        if (!i) {
            return {
                ...nodeData,
                children: nodeData.childs.map(child => this.formatData(child, i + 1))
            };
        }

        return {
            childs: [],
            children: [{
                ...nodeData,
                children: nodeData.childs.length
                    ? nodeData.childs.map(child => this.formatData(child, i + 1))
                    : [{ isEmpty: true }] // empty node is needed for equal distance between siblings
            }]
        };
    }

    toggleTreeVisibilityHandler = () => {
        const { toggleFullScreenHandler } = this.props;

        const isNotMobile = !isMobile; // !isMobile && !isSafari

        this.setState(prevState => ({
            showTree: isNotMobile
                ? true
                : !prevState.showTree
        }));

        toggleFullScreenHandler();
    }

    setInitialStructure = () => {
        const { fetchStructure } = this.props;

        fetchStructure('/office/structures/personal/tree', this.centerTree);
    }

    render() {
        const {
            isFullScreen,
            structureView,
            structure,
            structureDepth,
            openedNodesData,
            openNestedNodes,
            closeNestedNodes,
            fetchStructure,
            structureTable,
            fetchStructureTable,
            tableUrl
        } = this.props;

        const {
            translate,
            showTree,
            key
        } = this.state;

        const {
            nodeSvgShape,
            nodeSize,
            nodeSvgSize,
            styles,
            textLayout
        } = getConfig(structureView);

        let treeProps;

        if (structureView !== 'table') {
            const formattedData = this.formatData(structure.tree, 0);

            // rotate the structure from top to bottom
            if (structureView === 'horizontal') {
                formattedData.children.reverse();
            }
            
            treeProps = {
                data: formattedData,
                allowForeignObjects: true,
                translate,
                pathFunc: 'elbow',
                collapsible: false,
                textLayout,
                nodeSvgShape,
                transitionDuration: 0,
                nodeSize,
                orientation: structureView,
                styles,
                structureNode: {
                    render: (
                        <StructureNodeSVG
                            depth={structureDepth}
                            orientation={structureView}
                            openedNodesData={openedNodesData}
                            openNestedNodes={openNestedNodes}
                            closeNestedNodes={closeNestedNodes}
                            fetchStructure={fetchStructure}
                            centerTree={this.centerTree}
                        />
                    ),
                    nodeSvgSize
                }
            };
        }

        return (
            <>
                <StructureToolbar
                    isFullScreen={isFullScreen}
                    total={structure.total}
                    structureView={structureView}
                    showTree={showTree}
                    setInitialStructure={this.setInitialStructure}
                    toggleFullScreen={this.toggleTreeVisibilityHandler}
                />

                <div
                    id="treeWrapper"
                    className={`${structureView} ${ !showTree ? 'hidden-tree' : '' }`}
                    ref={tc => this.treeContainer = tc}
                >
                    {structureView === 'table' ? (
                        <StructureTable
                            data={structureTable}
                            structureDepth={structureDepth}
                            fetchStructureTable={fetchStructureTable}
                            tableUrl={tableUrl}
                        />
                    ) : showTree && (
                        <Tree
                            {...treeProps}
                            key={key}
                        />
                    )}

                    {!showTree && structureView !== 'table' && (
                        <div
                            className="toplife-structure__show-tree"
                            onClick={this.toggleTreeVisibilityHandler}
                        >
                            <strong className="toplife-structure__show-text">
                                Показать структуру на весь экран
                            </strong>
                            
                            <i className="fal fa-eye toplife-structure__show-icon" />
                        </div>
                    )}
                </div>
            </>
        );
    }
}

StructureTree.propTypes = {
    isFullScreen: PT.bool.isRequired,
    structure: PT.oneOfType([
        PT.shape({
            tree: PT.object,
            total: PT.string
        }),
        PT.array
    ]),
    structureDepth: PT.number,
    structureView: PT.string,
    toggleFullScreenHandler: PT.func.isRequired,
    openNestedNodes: PT.func.isRequired,
    closeNestedNodes: PT.func.isRequired,
    fetchStructure: PT.func.isRequired,
    structureTable: PT.exact({
        table: PT.object,
        breadcrumbs: PT.arrayOf(PT.object)
    }).isRequired,
    fetchStructureTable: PT.func.isRequired,
    tableUrl: PT.string.isRequired
};

export default StructureTree;
