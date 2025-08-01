import React from 'react';
import PT from 'prop-types';

const QualificationTooltipSVG = ({
    isRootNode,
    isVertical,
    rank
}) => (
    <g transform={ isRootNode && !isVertical ? 'translate(0,265)' : 'translate(0,0)' }>
        <rect
            x="-100"
            y={
                isRootNode
                    ? -25
                    : isVertical
                        ? 115
                        : 9
            }
            width="200"
            height="40"
            rx="3"
            ry="3"
            strokeWidth="2"
            fill="rgba(0, 0, 0, .8)"
        />

        <path
            d={
                `M -5,${
                    isRootNode
                        ? 14.5
                        : isVertical
                            ? 154.5
                            : 48.6
                } l 5,5 l 5,-5`
            }
            stroke="transparent"
            strokeWidth="2"
            fill="rgba(0, 0, 0, .8)"
        />

        <text
            x="-85"
            y={
                isRootNode
                    ? 0
                    : isVertical
                        ? 140
                        : 34
            }
            style={{
                fontSize: 13,
                fontWeight: 500,
                fill: '#fff'
            }}
        >
            {rank.label}:
        </text>

        <text
            x="-47"
            y={
                isRootNode
                    ? 0
                    : isVertical
                        ? 140
                        : 34
            }
            style={{
                fontSize: 13,
                fontWeight: 400,
                fill: '#fff'
            }}
        >
            {rank.value}
        </text>
    </g>
);

QualificationTooltipSVG.propTypes = {
    isRootNode: PT.bool.isRequired,
    isVertical: PT.bool.isRequired,
    rank: PT.exact({
        label: PT.string,
        value: PT.string
    })
};

export default QualificationTooltipSVG;
