import React from 'react';
import uuid from 'uuid/v4';
import PT from 'prop-types';

const SvgTextElement = ({
    name,
    nodeStyle,
    textLayout,
    attributes
}) => (
    <g>
        <text
            className="nodeNameBase"
            style={nodeStyle.name}
            textAnchor={textLayout.textAnchor}
            x={textLayout.x + 20}
            y={textLayout.y}
            transform={textLayout.transform}
            dy=".35em"
        >
            {name}
        </text>

        <text
            className="nodeAttributesBase"
            y={textLayout.y + 10}
            textAnchor={textLayout.textAnchor}
            transform={textLayout.transform}
            style={nodeStyle.attributes}
        >
            {
                attributes &&
                    Object.keys(attributes).map(labelKey => (
                        <tspan x={textLayout.x} dy="1.2em" key={uuid()}>
                            {labelKey}: {attributes[labelKey]}
                        </tspan>
                    ))
            }
        </text>
    </g>
);

SvgTextElement.propTypes = {
    name: PT.string.isRequired,
    attributes: PT.object,
    textLayout: PT.object.isRequired,
    nodeStyle: PT.object.isRequired
};

export default SvgTextElement;
