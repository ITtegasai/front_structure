import React, { useMemo } from 'react';
import PT from 'prop-types';

import Tooltip from '../../../../../layouts/jsx/Tooltip/Tooltip';

const StructureDepthMenu = ({ structureDepth, tooltip, onChangeRadioHandler }) => {
    const radioBtns = useMemo(() => [
        {
            label: '4 уровня',
            value: 4
        },
        {
            label: '7 уровней',
            value: 7
        },
        {
            label: '15 уровней',
            value: 15
        },
        {
            label: 'Все',
            value: 99
        },
    ], []);
    
    return (
        <div className="StructureTop-item StructureTop-item__depth">
            <label className="StructureTop-label">
                Глубина отображения
    
                <Tooltip
                    id="structure-depth"
                    content={ tooltip || 'Глубина отображения' }
                    place="right"
                    initiatorClass="StructureTop-label__tooltip"
                    tooltipClass="StructureTop-label__message"
                >
                    <i className="fal fa-question-circle" />
                </Tooltip>
            </label>
    
            <form className="StructureTop-switch">
                {radioBtns.map(({ label, value }) => {
                    const additionalClass = structureDepth === value ? 'StructureTop-switch__item--active' : '';

                    return (
                        <label
                            key={`structureDepth${value}`}
                            className={`StructureTop-switch__item ${additionalClass}`}
                        >
                            <input
                                type="radio"
                                onChange={onChangeRadioHandler}
                                name="structureDepth"
                                value={value}
                            />
            
                            {label}
                        </label>
                    );
                })}
            </form>
        </div>
    );
};

StructureDepthMenu.propTypes = {
    structureDepth: PT.number.isRequired,
    tooltip: PT.string,
    onChangeRadioHandler: PT.func.isRequired
};

export default StructureDepthMenu;
