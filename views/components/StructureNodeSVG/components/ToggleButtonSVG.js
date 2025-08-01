import React, { useState } from 'react';
import PT from 'prop-types';

const CLOSED = '#6a6a6a80';
const CLOSED_HOVERED = '#6a6a6ab3';
const OPENED = '#6a6a6a80';
const OPENED_HOVERED = '#6a6a6ab3';

const ToggleButtonSVG = ({
    isOpen,
    isRootNode,
    isVertical,
    toggleNodeTree
}) => {
    const [ isHovered, setIsHovered ] = useState(false);

    const color = isOpen ? OPENED : CLOSED;
    const darkColor = isOpen ? OPENED_HOVERED : CLOSED_HOVERED;

    const iconCoords = isVertical
        ? isOpen
            ? `M 5,${ isRootNode ? 73 : 213 } l -5,-5 l -5,5`
            : `M -5,${ isRootNode ? 68 : 208 } l 5,5 l 5,-5`
        : isOpen
            ? `M -20,${ isRootNode ? 98 : 238 } l -5,-5 l 5,-5`
            : `M -24,${ isRootNode ? 88 : 228 } l 5,5 l -5,5`

    return (
        <g transform={
            !isVertical
                ? isRootNode
                    ? 'translate(102,139.5)'
                    : 'translate(102,-233)'
                : 'translate(0,0)'
            }
        >
            <rect
                x="-32.5"
                y={ isRootNode ? 60 : 200 }
                width={ isVertical ? 65 : 20 }
                height={ isVertical ? 20 : 65 }
                rx="4"
                ry="4"
                fill={ isHovered ? darkColor : color }
                style={{
                    transition: 'fill 200ms ease',
                    cursor: 'pointer'
                }}
                onClick={toggleNodeTree}
                onMouseOver={() => setIsHovered(true)}
                onMouseOut={() => setIsHovered(false)}
            />

            <path
                style={{ cursor: 'pointer' }}
                d={iconCoords}
                stroke="#fff"
                strokeWidth="2"
                fill="transparent"
                onMouseOver={() => setIsHovered(true)}
                onClick={toggleNodeTree}
            />
        </g>
    );
};

ToggleButtonSVG.propTypes = {
    isOpen: PT.bool.isRequired,
    isRootNode: PT.bool.isRequired,
    isVertical: PT.bool.isRequired,
    toggleNodeTree: PT.func.isRequired
};

export default ToggleButtonSVG;
