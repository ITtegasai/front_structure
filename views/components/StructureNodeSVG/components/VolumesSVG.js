import React, { useCallback } from 'react';
import PT from 'prop-types';

import DropShadowSVG from './DropShadowSVG';

const textStyles = {
    fontSize: 13,
    fontWeight: 500,
    fill: '#3d4349'
};

const volumeStyles = {
    width: 80,
    height: 22,
    strokeWidth: 0.5,
    stroke: '#d8d9db',
    fill: '#fff',
    rx: 4,
    ry: 4
};

const BASE_OFFSET = 160;

const Volumes = ({ childs, volumes }) => {
    const getVolumeOffset = useCallback(volumeStr => {
        // one char has width of ~6.5
        const CHAR_WIDTH = 6.8;
        const COMMA_WIDTH = 3.3;

        const volumeWidth = (volumeStr.length - 1) * CHAR_WIDTH + COMMA_WIDTH;

        return (volumeStyles.width - volumeWidth) / 2;
    }, []);

    const findTwoEmptyNodes = useCallback(nodeChilds => {
        const emptyNodes = [];

        for (let i = 0; i < nodeChilds.length; i++) {
            const childNode = nodeChilds[i];

            if (childNode.id) continue;

            emptyNodes.push(i);
        }

        if (emptyNodes.length === 2) return true;

        const [ nodeIdx ] = emptyNodes;
        const siblingNode = nodeChilds[ nodeIdx ? 0 : 1 ];

        return !siblingNode.childs.length;
    }, []);

    if (!volumes || !childs.length) return null;

    const { left, right } = volumes;

    const leftVolume = left || (typeof left === 'number' ? '0,00' : null);
    const rightVolume = right || (typeof right === 'number' ? '0,00' : null);

    if (!leftVolume || !rightVolume) return null;

    const hasTwoEmptyNodes = findTwoEmptyNodes(childs);

    const leftVolumeId = `left-volume-${Math.random()}`;
    const rightVolumeId = `right-volume-${Math.random()}`;

    return (
        <g transform="translate(-30,100)">
            <DropShadowSVG
                id={leftVolumeId}
                y="2.5"
                blur="1.5"
            />

            <DropShadowSVG
                id={rightVolumeId}
                y="2.5"
                blur="1.5"
            />

            <g transform={
                hasTwoEmptyNodes
                    ? 'translate(-165,65)'
                    : `translate(${-10 - BASE_OFFSET},0)`
                }
            >
                <rect
                    {...volumeStyles}
                    filter={`url(#dropshadow-${leftVolumeId})`}
                />

                <text
                    x={getVolumeOffset(leftVolume)}
                    y="15.5"
                    style={textStyles}
                >
                    {leftVolume}
                </text>
            </g>

            <g transform={
                hasTwoEmptyNodes
                    ? 'translate(145,65)'
                    : `translate(${-10 + BASE_OFFSET},0)`
                }
            >
                <rect
                    {...volumeStyles}
                    filter={`url(#dropshadow-${rightVolumeId})`}
                />

                <text
                    x={getVolumeOffset(rightVolume)}
                    y="15.5"
                    style={textStyles}
                >
                    {rightVolume}
                </text>
            </g>
        </g>
    );
};

Volumes.propTypes = {
    volumes: PT.exact({
        left: PT.oneOfType([
            PT.string,
            PT.number
        ]),
        right: PT.oneOfType([
            PT.string,
            PT.number
        ])
    }),
    childs: PT.array
};

export default Volumes;
