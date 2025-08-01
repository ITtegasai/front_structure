import React, { useCallback } from 'react';
import PT from 'prop-types';

import StructureViewMenu from './components/StructureViewMenu';
import StructureSearchMenu from './components/StructureSearchMenu';
import StructureDepthMenu from './components/StructureDepthMenu';
import ActiveForm from '../../../../common/views/active_forms/Active_form';
import Tooltip from '../../../../layouts/jsx/Tooltip/Tooltip';

const StructureTop = ({
    submitButton,
    sortingForm,
    searchValue,
    structureView,
    structureDepth,
    tooltips,
    changeStructureView,
    changeStructureDepth,
    searchStructures,
    setSearchValue,
    setSearchedStructures,
    onFilterHandler,
    fetchStructure,
    csrf
}) => {
    const clearSearchedStructures = useCallback(() => {
        fetchStructure('/office/structures/personal/tree');
        setSearchValue('');
        setSearchedStructures(null);
    }, []);

    const onChangeRadioHandler = useCallback(e => {
        const { name, value } = e.target;

        if (name === 'structureView') {
            changeStructureView(value);
        } else {
            changeStructureDepth(+value);
        }

        setSearchedStructures(null);
    }, []);

    const onSubmitHandler = useCallback(e => {
        e.preventDefault();

        if (!searchValue) return;

        const searchParam = `PersonalSearch[query]=${searchValue}`;

        searchStructures(`/office/structures/personal/search?${searchParam}&page=1`);
    }, [searchValue]);

    const onSearchHandler = useCallback(e => {
        setSearchValue(e.target.value);
    }, []);

    const onResetHandler = useCallback(() => {
        fetchStructure('/office/structures/personal/tree');
    }, []);

    return (
        <div className="toplife-structure__toolbar">
            <div className="toplife-structure__top-menu">
                <StructureViewMenu
                    structureView={structureView}
                    tooltip={tooltips ? tooltips.view : null}
                    onChangeRadioHandler={onChangeRadioHandler}
                />

                <StructureSearchMenu
                    searchValue={searchValue}
                    tooltip={tooltips ? tooltips.search : null}
                    onSubmitHandler={onSubmitHandler}
                    onSearchHandler={onSearchHandler}
                    clearSearchedStructures={clearSearchedStructures}
                />
            </div>

            {/* <StructureDepthMenu
                structureDepth={structureDepth}
                tooltip={tooltips ? tooltips.depth : null}
                onChangeRadioHandler={onChangeRadioHandler}
            /> */}

            {structureView !== 'table' && (
                <div className="toplife-structure__bottom-menu">
                    <ActiveForm
                        csrf={csrf}
                        formName="structures-settings"
                        formObj={sortingForm}
                        filterForm={true}
                        formClass="toplife-structure__sorting-form"
                        labelClass="toplife-structure__label"
                        selectWrapClass="toplife-structure__select-wrapper"
                        selectClass="toplife-structure__select"
                        buttonWrapper="toplife-structure__btns"
                        subButClass="toplife-structure__submit-btn"
                        submitButText={<Tooltip content={submitButton.hint} id={`submitButton__hint`}>{submitButton.title}</Tooltip>}
                        cleanButClass="toplife-structure__cancel-btn"
                        cleanButText="Сбросить"
                        filterFormHandler={onFilterHandler}
                        resetBtnHandler={onResetHandler}
                    />

                    <ul className="toplife-structure__indicator-list">
                        <li className="toplife-structure__indicator-item">
                            <div className="toplife-structure__indicator-color toplife-structure__indicator-color--green" />

                            <span className="toplife-structure__indicator-text">
                                Выполнена активность
                            </span>
                        </li>

                        <li className="toplife-structure__indicator-item">
                            <div className="toplife-structure__indicator-color toplife-structure__indicator-color--blue" />
                            
                            <span className="toplife-structure__indicator-text">
                                Не выполнена активность
                            </span>
                        </li>

                        <li className="toplife-structure__indicator-item">
                            <div className="toplife-structure__indicator-color toplife-structure__indicator-color--grey" />
                            
                            <span className="toplife-structure__indicator-text">
                                Не соответствует фильтру
                            </span>
                        </li>
                    </ul>
                </div>
            )}
        </div>
    );
};

StructureTop.propTypes = {
    searchValue: PT.string.isRequired,
    structureView: PT.string.isRequired,
    structureDepth: PT.oneOfType([
        PT.number,
        PT.string
    ]).isRequired,
    tooltips: PT.shape({
        view: PT.string,
        search: PT.string,
        depth: PT.string
    }),
    changeStructureView: PT.func.isRequired,
    changeStructureDepth: PT.func.isRequired,
    searchStructures: PT.func.isRequired,
    setSearchValue: PT.func.isRequired,
    setSearchedStructures: PT.func.isRequired,
    fetchStructure: PT.func.isRequired
};

export default StructureTop;
