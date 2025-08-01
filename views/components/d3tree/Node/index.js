import React, { Component } from 'react';
import PT from 'prop-types';
import { select } from 'd3';

class Node extends Component {
    state = {
        transform: this.setTransform(this.props.nodeData, this.props.orientation, true),
        initialStyle: {
            stroke: 'none',
            strokeWidth: 'unset'
        }
    }

    componentDidMount() {
        const { nodeData, orientation } = this.props;

        const transform = this.setTransform(nodeData, orientation);
        this.applyTransform(transform);
    }

    componentWillUpdate(nextProps) {
        const transform = this.setTransform(nextProps.nodeData, nextProps.orientation);
        this.applyTransform(transform);
    }

    shouldComponentUpdate(nextProps) {
        return this.shouldNodeTransform(this.props, nextProps);
    }

    shouldNodeTransform = (ownProps, nextProps) =>
        nextProps.subscriptions !== ownProps.subscriptions ||
        nextProps.nodeData.x !== ownProps.nodeData.x ||
        nextProps.nodeData.y !== ownProps.nodeData.y ||
        nextProps.orientation !== ownProps.orientation;

    setTransform(nodeData, orientation, shouldTranslateToOrigin = false) {
        const { x, y, parent, depth, level } = nodeData;

        if (shouldTranslateToOrigin) {
            const originX = parent ? parent.x : 0;
            const originY = parent ? parent.y : 0;

            return orientation === 'horizontal'
                ? `translate(${originY},${originX})`
                : `translate(${originX},${originY})`;
        }

        if (orientation === 'horizontal') {
            if (depth === 0) {
                if (level === 0) {
                    return 'translate(-180, -230)';
                }
                
                return 'translate(-180, -231.5)';
            }

            // standard horizontal
            return `translate(${y},${x})`;
        }

        // standard vertical
        return `translate(${x},${y})`;
    }

    applyTransform(transform, opacity = 1, done = () => {}) {
        select(this.node)
            .attr('transform', transform)
            .style('opacity', opacity);
        done();
    }

    // NOTE: is not used currently
    renderNodeElement = nodeStyle => {
        const { nodeSvgShape } = this.props;

        return nodeSvgShape.shape === 'none'
            ? null
            : React.createElement(nodeSvgShape.shape, {
                ...nodeStyle.circle,
                ...nodeSvgShape.shapeProps,
            });
    }

    handleClick = evt => {
        this.props.onClick(this.props.nodeData.id, evt);
    }

    handleOnMouseOver = evt => {
        this.props.onMouseOver(this.props.nodeData.id, evt);
    }

    handleOnMouseOut = evt => {
        this.props.onMouseOut(this.props.nodeData.id, evt);
    }

    componentWillLeave(done) {
        const { nodeData, orientation } = this.props;

        const transform = this.setTransform(nodeData, orientation, true);
        this.applyTransform(transform, 0, done);
    }

    render() {
        const {
            nodeData,
            structureNode,
            orientation
        } = this.props;

        // NOTE: possibly could be used, but currently is useless
        // const nodeStyle = nodeData._children ? { ...styles.node } : { ...styles.leafNode };

        if (!nodeData.username) return null;

        const isRootNode = nodeData.depth === 0;
        let sizes = structureNode.nodeSvgSize;

        if (isRootNode) {
            sizes = {
                ...structureNode.nodeSvgSize,
                y: orientation === 'vertical' ? -120 : 145
            };
        }

        return (
            <g
                id={nodeData.id}
                ref={n => this.node = n}
                style={this.state.initialStyle}
                className={nodeData._children ? 'nodeBase' : 'leafNodeBase'}
                transform={this.state.transform}
                onClick={this.handleClick}
                onMouseOver={this.handleOnMouseOver}
                onMouseOut={this.handleOnMouseOut}
            >
                {React.cloneElement(structureNode.render, {
                    nodeData,
                    sizes,
                    isRootNode,
                    isEmptyNode: !nodeData.id,
                    transform: this.state.transform
                })}
            </g>
        );
    }
}

Node.defaultProps = {
    structureNode: null,
    attributes: undefined,
    styles: {
        node: {
            circle: {},
            name: {},
            attributes: {}
        },
        leafNode: {
            circle: {},
            name: {},
            attributes: {}
        }
    }
};

Node.propTypes = {
    nodeData: PT.object.isRequired,
    nodeSvgShape: PT.object.isRequired,
    structureNode: PT.object,
    nodeSize: PT.object.isRequired,
    orientation: PT.oneOf(['horizontal', 'vertical']).isRequired,
    transitionDuration: PT.number.isRequired,
    onClick: PT.func.isRequired,
    onMouseOver: PT.func.isRequired,
    onMouseOut: PT.func.isRequired,
    attributes: PT.object,
    textLayout: PT.object.isRequired,
    subscriptions: PT.object.isRequired,
    allowForeignObjects: PT.bool.isRequired,
    styles: PT.object
};

export default Node;
