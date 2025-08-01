import React from 'react';
import PT from 'prop-types';

const DropShadowSVG = ({
    id,
    x = 0,
    y = 5,
    opacity = 0.2,
    blur = 3
}) => (
    <filter id={`dropshadow-${id}`} height="130%">
        <feGaussianBlur
            in="SourceAlpha"
            stdDeviation={blur}
        />

        <feOffset
            dx={x}
            dy={y}
            result="offsetblur"
        />

        <feComponentTransfer>
            <feFuncA
                type="linear"
                slope={opacity}
            />
        </feComponentTransfer>

        <feMerge> 
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
        </feMerge>
    </filter>
);

DropShadowSVG.propTypes = {
    id: PT.string.isRequired,
    x: PT.oneOfType([
        PT.string,
        PT.number
    ]),
    y:PT.oneOfType([
        PT.string,
        PT.number
    ]),
    opacity: PT.oneOfType([
        PT.string,
        PT.number
    ]),
    blur: PT.oneOfType([
        PT.string,
        PT.number
    ])
};

export default DropShadowSVG;
