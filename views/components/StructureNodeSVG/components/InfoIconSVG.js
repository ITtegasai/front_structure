import React from 'react';
import PT from 'prop-types';

const InfoIconSVG = ({
    nodeColor,
    textColor,
    isRootNode,
    isVertical,
    setShowInfoTooltip
}) => (
    <g
        transform={
            `translate(35, ${
                isRootNode
                    ? 0
                    : isVertical
                        ? 140
                        : 35
            })`
        }
        width="15"
        height="15"
        onMouseOver={() => setShowInfoTooltip(true)}
        onMouseOut={() => setShowInfoTooltip(false)}
        style={{ cursor: 'default' }}
    >
        <rect
            width="15"
            height="15"
            fill={nodeColor}
        />

        <path d="M7.5 0C3.3645 0 0 3.36455 0 7.50005C0 11.6355 3.3645 15 7.5 15C11.6355 15 15 11.6355 15 7.50005C15 3.36455 11.6355 0 7.5 0ZM7.5 13.6364C4.11636 13.6364 1.36364 10.8836 1.36364 7.50005C1.36364 4.11646 4.11636 1.36364 7.5 1.36364C10.8836 1.36364 13.6364 4.11646 13.6364 7.50005C13.6364 10.8836 10.8836 13.6364 7.5 13.6364Z" fill={textColor} />

        <path d="M7.5 2.8125C6.98305 2.8125 6.5625 3.23325 6.5625 3.75042C6.5625 4.26713 6.98305 4.6875 7.5 4.6875C8.01695 4.6875 8.4375 4.26713 8.4375 3.75042C8.4375 3.23325 8.01695 2.8125 7.5 2.8125Z" fill={textColor} />

        <path d="M7.5 6.5625C6.98225 6.5625 6.5625 6.87731 6.5625 7.26562V11.4844C6.5625 11.8727 6.98225 12.1875 7.5 12.1875C8.01775 12.1875 8.4375 11.8727 8.4375 11.4844V7.26562C8.4375 6.87731 8.01775 6.5625 7.5 6.5625Z" fill={textColor} />
    </g>
);

InfoIconSVG.propTypes = {
    nodeColor: PT.string.isRequired,
    isRootNode: PT.bool.isRequired,
    isVertical: PT.bool.isRequired,
    setShowInfoTooltip: PT.func.isRequired
};

export default InfoIconSVG;
