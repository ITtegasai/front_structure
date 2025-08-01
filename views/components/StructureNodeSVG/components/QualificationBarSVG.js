import React from 'react';
import PT from 'prop-types';

const QualificationBarSVG = ({
    isRootNode,
    isVertical,
    isEmptyNode,
    qualificationLevel,
    qualificationsMaxLevel,
    setShowQualificationTooltip
}) => {
    if (isEmptyNode) return null;
    
    const amount = qualificationLevel
            ? Math.round(qualificationLevel / (qualificationsMaxLevel / 5))
            : 0;

    return (
        <g
            width="100"
            height="16"
            transform={ isRootNode && !isVertical ? 'translate(0,265)' : 'translate(0,0)' }
            style={{ cursor: isEmptyNode ? 'inherit' : 'default' }}
        >
            <rect
                x="-50"
                y={
                    isRootNode
                        ? 25
                        : isVertical
                            ? 165
                            : 59
                }
                width="100"
                height="16"
                rx="3"
                ry="3"
                strokeWidth="0.9"
                stroke="#d8d9db"
                fill="#fff"
                onMouseOver={() => setShowQualificationTooltip(true)}
                onMouseOut={() => setShowQualificationTooltip(false)}
            />
    
            {['#f7b73166', '#f7b73180', '#f7b73199', '#f7b731b3', '#f7b731']
                .slice(0, amount)
                .map((color, i) => {
                    const width = (100 - 3 * 6) / 5;
                    const xAxis = -47 + (i * width) + (i && i * 3);
        
                    return (
                        <rect
                            key={color}
                            x={+xAxis.toFixed(1)}
                            y={
                                isRootNode
                                    ? 28
                                    : isVertical
                                        ? isRootNode
                                            ? 169
                                            : 168
                                        : 63
                            }
                            width={width}
                            height="10"
                            rx="2"
                            ry="2"
                            fill={color}
                            onMouseOver={() => setShowQualificationTooltip(true)}
                        />
                    )
            })}
        </g>
    );
};

QualificationBarSVG.propTypes = {
    isRootNode: PT.bool.isRequired,
    isEmptyNode: PT.bool.isRequired,
    isVertical: PT.bool.isRequired,
    qualificationLevel: PT.number,
    qualificationsMaxLevel: PT.string,
    setShowQualificationTooltip: PT.func.isRequired
};

export default QualificationBarSVG;
