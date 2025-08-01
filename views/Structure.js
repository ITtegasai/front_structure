import React from 'react';
import PT from 'prop-types';
import classNames from 'classnames';

import StructureTop from './components/StructureTop/StructureTop';
import StructureTree from './components/StructureTree';
import StructureSearchResult from './components/StructureSearchResult';
import LoadingScreen from './components/LoadingScreen';
import { useStructureEvent } from '../hooks/useStructureEvent';

const Structure = ({
    initialStructure,
    submitButton,
    initialFormData,
    tooltips,
    csrf,
    tableUrl
}) => {
    const {
        structure,
        structureView,
        structureDepth,
        searchValue,
        setSearchValue,
        searchedStructures,
        setSearchedStructures,
        openedNodesData,
        isFullScreen,
        filterFormData,
        showLoader,
        toggleFullScreenHandler,
        changeStructureView,
        changeStructureDepth,
        searchStructures,
        openNestedNodes,
        closeNestedNodes,
        filterByMarketingAndActivity,
        structureTable,
        fetchStructure,
        fetchStructureTable,
        fetchStructureTreeAndTable
    } = useStructureEvent({
        initialStructure,
        initialFormData,
        tableUrl
    });

    return (
        <div className="toplife-structure">
            <StructureTop
                submitButton={submitButton}
                sortingForm={filterFormData}
                searchValue={searchValue}
                structureView={structureView}
                structureDepth={structureDepth}
                tooltips={tooltips}
                searchStructures={searchStructures}
                changeStructureView={changeStructureView}
                changeStructureDepth={changeStructureDepth}
                setSearchValue={setSearchValue}
                setSearchedStructures={setSearchedStructures}
                onFilterHandler={filterByMarketingAndActivity}
                fetchStructure={fetchStructure}
                csrf={csrf}
            />

            <LoadingScreen show={showLoader} />

            <div
                data-wrapper="structure-wrapper"
                className={classNames('toplife-structure__wrapper', [
                    !!searchedStructures
                        ? 'toplife-structure__wrapper--table'
                        : `toplife-structure__wrapper--${structureView}`
                ])}
            >
                {searchedStructures ? (
                    <StructureSearchResult
                        searchValue={searchValue}
                        searchedStructures={searchedStructures}
                        fetchStructureTreeAndTable={fetchStructureTreeAndTable}
                        searchStructures={searchStructures}
                    />
                ) : (
                    <StructureTree
                        isFullScreen={isFullScreen}
                        structure={structure}
                        structureView={structureView}
                        structureDepth={structureDepth}
                        openedNodesData={openedNodesData}
                        toggleFullScreenHandler={toggleFullScreenHandler}
                        openNestedNodes={openNestedNodes}
                        closeNestedNodes={closeNestedNodes}
                        fetchStructure={fetchStructure}
                        structureTable={structureTable}
                        fetchStructureTable={fetchStructureTable}
                        tableUrl={tableUrl}
                    />
                )}
            </div>
        </div>
    );
};

Structure.propTypes = {
    initialStructure: PT.object.isRequired,
    initialFormData: PT.object,
    tooltips: PT.shape({
        view: PT.string,
        search: PT.string,
        depth: PT.string
    }),
    tableUrl: PT.string.isRequired
};

export default Structure;
