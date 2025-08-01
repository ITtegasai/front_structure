import React from 'react';
import PT from 'prop-types';

const textStyles = {
    fontSize: 13,
    fontWeight: 400,
    fill: '#fff'
};

const ImageTooltipSVG = ({
    // FIX: temporary disabled due to long name
    userName,
    isRootNode,
    isVertical
}) => (
    <g transform={ isRootNode && !isVertical ? 'translate(-15,83)' : 'translate(-15,-184)' }>
        <rect
            x="-100"
            y={
                isRootNode
                    ? -25
                    : isVertical
                        ? 115
                        : 9
            }
            width="230"
            height="78"
            rx="3"
            ry="3"
            strokeWidth="2"
            fill="rgba(0, 0, 0, .8)"
        />

        <path
            d={
                `M 10,${
                    isRootNode
                        ? 52.5
                        : isVertical
                            ? 192.5
                            : 86.6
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
            style={textStyles}
        >
            Для перехода на структуру
        </text>

        <text
            x="-85"
            y={
                isRootNode
                    ? 19
                    : isVertical
                        ? 159
                        : 53
            }
            style={textStyles}
        >
            этого пользователя кликните
        </text>

        {/* FIX: temporary disabled due to long name
        <text
            x="2"
            y={
                isRootNode
                    ? 19
                    : isVertical
                        ? 159
                        : 53
            }
            style={{
                ...textStyles,
                fontWeight: 500
            }}
        >
            {userName},
        </text> */}

        <text
            x="-85"
            y={
                isRootNode
                    ? 38
                    : isVertical
                        ? 178
                        : 72
            }
            style={textStyles}
        >
            дважды на его аватар
        </text>
    </g>
);

ImageTooltipSVG.propTypes = {
    userName: PT.string.isRequired,
    isRootNode: PT.bool.isRequired,
    isVertical: PT.bool.isRequired
};

export default ImageTooltipSVG;
