import React, { useMemo } from 'react';
import ReactDOM from 'react-dom';
import PT from 'prop-types';

import { capitalize } from '../../../../../common/funcs/capitalize';

const textStyles = {
    fontSize: 13,
    fontWeight: 400,
    fill: '#fff'
};

const InfoTooltipSVG = ({
    transform,
    isVertical,
    isRootNode,
    nodeData: {
        username,
        first_name,
        last_name,
        level,
        rank,
        registrationDate,
        sssPoints,
        mainPoints
    }
}) => {
    const translate = useMemo(() => {
        const startIndex = transform.indexOf('(');

        const [ x, y ] = transform.slice(startIndex + 1, -1).split(',');

        let offsetX = 0;
        let offsetY = 265;

        if (!isVertical) {
            if (isRootNode) {
                offsetX = -180;
                offsetY = level > 0 ? 298.5 : 300;
            } else {
                offsetX = 120;
                offsetY = 51;
            }
        }

        return `translate(${+x + offsetX}, ${+y + offsetY})`;
    }, [transform, isVertical]);

    const isMissingSSS = sssPoints.value === null;

    return ReactDOM.createPortal((
        <g transform={translate}>
            <rect
                x="75"
                y={ isRootNode ? -350 : -100 }
                width="300"
                height={ isMissingSSS ? 145 : 165 }
                rx="3"
                ry="3"
                strokeWidth="2"
                fill="rgba(0, 0, 0, .8)"
            />
    
            <path
                d={`M 75,${ isRootNode ? -262 :  -13 } l -5,5 l 5,5`}
                stroke="transparent"
                strokeWidth="2"
                fill="rgba(0, 0, 0, .8)"
            />
    
            {[
                {
                    id: 1,
                    label: 'ID',
                    value: username,
                    offsetX: 112
                },
                {
                    id: 2,
                    label: 'Имя',
                    value: capitalize(first_name) || '-',
                    offsetX: 125
                },
                {
                    id: 3,
                    label: 'Фамилия',
                    value: capitalize(last_name) || '-',
                    offsetX: 161
                },
                {
                    id: 4,
                    label: rank.label,
                    value: rank.value,
                    offsetX: 128
                },
                {
                    id: 5,
                    label: registrationDate.label,
                    value: registrationDate.value || '-',
                    offsetX: 222
                },
                {
                    id: 6,
                    label: sssPoints.label,
                    value: sssPoints.value,
                    offsetX: 148
                },
                {
                    id: 7,
                    label: mainPoints.label,
                    value: mainPoints.value,
                    offsetX: 235
                }
            ]
            .filter(({ id }) => {
                if (isMissingSSS && id === 6) {
                    return false;
                }

                return true;
            })
            .map(({ id, label, value, offsetX }, i) => (
                <g key={id}>
                    <text
                        x="90"
                        y={
                            isRootNode
                                ? -325 + (i * 20)
                                : -75 + (i * 20)
                        }
                        style={{
                            ...textStyles,
                            fontWeight: 500
                        }}
                    >
                        {label}:
                    </text>
    
                    <text
                        x={offsetX}
                        y={
                            isRootNode
                                ? -325 + (i * 20)
                                : -75 + (i * 20)
                        }
                        style={textStyles}
                    >
                        {value}
                    </text>
                </g>
            ))}
        </g>
    ), document.querySelector('#structure-svg'));
};

InfoTooltipSVG.propTypes = {
    transform: PT.string.isRequired,
    isVertical: PT.bool.isRequired,
    isRootNode: PT.bool.isRequired,
    nodeData: PT.shape({
        username: PT.string,
        first_name: PT.string,
        last_name: PT.string,
        level: PT.number,
        rank: PT.exact({
            label: PT.string,
            value: PT.string
        }),
        registrationDate: PT.exact({
            label: PT.string,
            value: PT.string
        }),
        sssPoints: PT.exact({
            label: PT.string,
            value: PT.number
        }),
        mainPoints: PT.exact({
            label: PT.string,
            value: PT.string,
            show: PT.bool
        })
    }).isRequired
};

export default InfoTooltipSVG;
