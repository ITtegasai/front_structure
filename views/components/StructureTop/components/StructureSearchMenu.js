import React from 'react';
import PT from 'prop-types';
import classNames from 'classnames';

import Tooltip from '../../../../../layouts/jsx/Tooltip/Tooltip';
import crossIconSrc from '../../../../../layouts/images/cross-icon.png';

const StructureSearchMenu = ({
    searchValue,
    tooltip,
    onSubmitHandler,
    onSearchHandler,
    clearSearchedStructures
}) => (
    <div className="toplife-structure__search-menu">
        <h1 className="toplife-structure__menu-title">
            Поиск пользователя

            <Tooltip
                id="structure-search"
                content={tooltip || 'Поиск пользователя'}
                place="right"
                initiatorClass="toplife-structure__tooltip"
                tooltipClass="toplife-structure__message"
            >
                <i className="fal fa-question-circle toplife-structure__question-icon" />
            </Tooltip>
        </h1>

        <form
            className="toplife-structure__search-form"
            autoComplete="off"
            noValidate
            onSubmit={onSubmitHandler}
        >
            <div className="toplife-structure__search-wrapper">
                <label
                    htmlFor="search-node"
                    className={classNames('toplife-structure__search-label', {
                        'toplife-structure__search-label--filled': searchValue
                    })}
                >
                    IP, Имя, Фамилия
                </label>

                <input
                    id="search-node"
                    type="text"
                    className="toplife-structure__search-input"
                    value={searchValue}
                    onChange={onSearchHandler}
                />

                <i
                    className={classNames('fal fa-search toplife-structure__search-icon', {
                        'toplife-structure__search-icon--disabled': !searchValue
                    })}
                    onClick={onSubmitHandler}
                />

                {!!searchValue.length && (
                    <div
                        className="toplife-structure__clear-wrapper"
                        onClick={clearSearchedStructures}
                    >
                        <img
                            src={crossIconSrc}
                            alt="Clear search"
                            className="toplife-structure__clear-icon"
                        />
                    </div>
                )}
            </div>
        </form>
    </div>
);

StructureSearchMenu.propTypes = {
    searchValue: PT.string.isRequired,
    tooltip: PT.string,
    onSubmitHandler: PT.func.isRequired,
    onSearchHandler: PT.func.isRequired,
    clearSearchedStructures: PT.func.isRequired
};

export default StructureSearchMenu;
