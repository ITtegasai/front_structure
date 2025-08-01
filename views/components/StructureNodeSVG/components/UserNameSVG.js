import React from 'react';
import PT from 'prop-types';

import InfoIconSVG from './InfoIconSVG';

const UserNameSVG = ({
    nodeColor,
    textColor,
    isRootNode,
    isVertical,
    isEmptyNode,
    userName,
    setShowInfoTooltip
}) => (
    <g transform={
        isRootNode && !isVertical
            ? 'translate(0,265)'
            : isEmptyNode
                ? 'translate(0,14)'
                : 'translate(0,0)'
        }
    >
        <text
            x={ isEmptyNode ? -41 : -50 }
            y={
                isRootNode
                    ? 12
                    : isVertical
                        ? 152
                        : 46
            }
            style={{
                fontSize: 12,
                fill: textColor
            }}
        >
            {userName}
        </text>

        {
            !isEmptyNode &&
                <InfoIconSVG
                    nodeColor={nodeColor}
                    textColor={textColor}
                    isRootNode={isRootNode}
                    isVertical={isVertical}
                    setShowInfoTooltip={setShowInfoTooltip}
                />
        }
    </g>
);

UserNameSVG.propTypes = {
    nodeColor: PT.string.isRequired,
    textColor: PT.string.isRequired,
    isRootNode: PT.bool.isRequired,
    isEmptyNode: PT.bool.isRequired,
    isVertical: PT.bool.isRequired,
    setShowInfoTooltip: PT.func.isRequired
};

export default UserNameSVG;
