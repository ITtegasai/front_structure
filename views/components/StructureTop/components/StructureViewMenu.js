import React from 'react';
import PT from 'prop-types';
import classNames from 'classnames';

import Tooltip from '../../../../../layouts/jsx/Tooltip/Tooltip';

const RADIO_BTNS = [
    {
        label: 'Вертикально',
        value: 'vertical'
    },
    {
        label: 'Горизонтально',
        value: 'horizontal'
    },
    {
        label: 'Таблица',
        value: 'table'
    },
];

const StructureViewMenu = ({ structureView, tooltip, onChangeRadioHandler }) => {
    return (
        <div className="toplife-structure__view-menu">
            <h1 className="toplife-structure__menu-title">
                Вид структуры
    
                <Tooltip
                    id="structure-view"
                    content={tooltip || 'Вид структуры'}
                    place="right"
                    initiatorClass="toplife-structure__tooltip"
                    tooltipClass="toplife-structure__message"
                >
                    <i className="fal fa-question-circle toplife-structure__question-icon" />
                </Tooltip>
            </h1>
    
            <div className="toplife-structure__radio-btns">
                {RADIO_BTNS.map(({ label, value }) => (
                    <label
                        key={value}
                        className={classNames('toplife-structure__radio-btn', {
                            'toplife-structure__radio-btn--active': structureView === value
                        })}
                    >
                        <input
                            type="radio"
                            name="structureView"
                            className="toplife-structure__radio-input"
                            value={value}
                            onChange={onChangeRadioHandler}
                        />
        
                        <span className="toplife-structure__radio-text">
                            {label}
                        </span>
                    </label>
                ))}
            </div>
        </div>
    );
};

StructureViewMenu.propTypes = {
    structureView: PT.string.isRequired,
    tooltip: PT.string,
    onChangeRadioHandler: PT.func.isRequired
};

export default StructureViewMenu;
