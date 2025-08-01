import React, { useMemo } from 'react';
import PT from 'prop-types';

import Tooltip from '../../../layouts/jsx/Tooltip/Tooltip';
import structureIconSrc from '../../images/structure-icon.svg';
import downloadIconSrc from '../../images/download-icon.svg';
import expandIconSrc from '../../images/expand-icon.svg';
import minimizeIconSrc from '../../images/minimize-icon.svg';

const StructureToolbar = ({
    isFullScreen,
    total,
    structureView,
    setInitialStructure,
    toggleFullScreen,
    showTree
}) => {
    const topClasses = useMemo(() => {
        const cssClasses = ['toplife-structure__tree-top'];

        if (structureView === 'table') {
            cssClasses.push('toplife-structure__tree-top--table');
        }

        if (isFullScreen) {
            cssClasses.push('toplife-structure__tree-top--collapsed');
        }

        if (!showTree) {
            cssClasses.push('toplife-structure__tree-top--hidden');
        }

        return cssClasses.join(' ');
    }, [structureView, isFullScreen, showTree]);

    const infoClasses = useMemo(() => {
        const cssClasses = ['toplife-structure__tree-info'];

        if (isFullScreen) {
            cssClasses.push('toplife-structure__tree-info--hidden');
        }

        return cssClasses.join(' ');
    }, [isFullScreen]);

    const toolsClasses = useMemo(() => {
        const cssClasses = ['toplife-structure__tree-tools'];

        if (isFullScreen) {
            cssClasses.push('toplife-structure__tree-tools--fixed');
        }

        return cssClasses.join(' ');
    }, [isFullScreen]);

    const { minimizeIconClasses, expandIconClasses } = useMemo(() => {
        const minimizeClasses = ['toplife-structure__toolbar-icon'];
        const expandClasses = ['toplife-structure__toolbar-icon'];

        if (isFullScreen) {
            expandClasses.push('toplife-structure__toolbar-icon--hidden');
        } else {
            minimizeClasses.push('toplife-structure__toolbar-icon--hidden');
        }

        return {
            minimizeIconClasses: minimizeClasses.join(' '),
            expandIconClasses: expandClasses.join(' ')
        };
    }, [isFullScreen]);

    return (
        <div className={topClasses}>
            <div className={infoClasses}>
                <h1 className="toplife-structure__tree-title">
                    Линейная структура
                </h1>
    
                <div className="toplife-structure__tree-size">
                    <img
                        src={structureIconSrc}
                        alt="Structure Nodes"
                        className="toplife-structure__tree-icon"
                    />

                    <span className="toplife-structure__tree-text">
                        {total} человек
                    </span>
                </div>
            </div>
    
            {
                showTree && structureView !== 'table' &&
                    <div className={toolsClasses}>
                        <Tooltip
                            id="structure-begin-tooltip"
                            content="Вернуться в начало структуры"
                            place="left"
                            initiatorClass="toplife-structure__toolbar-tooltip toplife-structure__toolbar-tooltip--begin"
                        >
                            <div
                                className="toplife-structure__icon-wrapper"
                                onClick={setInitialStructure}
                            >
                                <img
                                    src={downloadIconSrc}
                                    alt="Return to starting position"
                                    className="toplife-structure__toolbar-icon"
                                />
                            </div>
                        </Tooltip>
            
                        <Tooltip
                            id="structure-fullscreen-tooltip"
                            content={ isFullScreen ? 'Свернуть структуру' : 'Развернуть структуру на весь экран' }
                            place="left"
                            initiatorClass="toplife-structure__toolbar-tooltip"
                        >
                            <div
                                className="toplife-structure__icon-wrapper"
                                onClick={toggleFullScreen}
                            >
                                <img
                                    src={minimizeIconSrc}
                                    alt="Minimize fullscreen"
                                    className={minimizeIconClasses}
                                />

                                <img
                                    src={expandIconSrc}
                                    alt="Expand fullscreen"
                                    className={expandIconClasses}
                                />
                            </div>
                        </Tooltip>
                    </div>
            }
        </div>
    );
};

StructureToolbar.propTypes = {
    isFullScreen: PT.bool.isRequired,
    total: PT.string.isRequired,
    structureView: PT.string.isRequired,
    setInitialStructure: PT.func.isRequired,
    toggleFullScreen: PT.func.isRequired
};

export default StructureToolbar;
