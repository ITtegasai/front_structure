import React, { useState, useCallback, useMemo, useEffect } from 'react';
import PT from 'prop-types';
import classNames from 'classnames';
import uuid from 'uuid/v1';
import queryString from 'query-string';
import Select from 'react-select';

import ReactGridView from '../../../common/views/ReactGridView';
import Scroller from '../../../layouts/jsx/Scroller/scroller';
import Tooltip from '../../../layouts/jsx/Tooltip/Tooltip';

const COLUMN_TYPES = ['custom', 'custom', 'str', 'custom', 'str', 'str', 'str', 'str', 'str'];

const StructureTable = ({
    data: {
        table,
        breadcrumbs
    },
    fetchStructureTable,
    tableUrl
}) => {
    const selectOptions = useMemo(() => {
        if (!breadcrumbs) return [];

        return breadcrumbs.map(({ url, title }) => ({
            label: title,
            value: url
        }));
    }, [breadcrumbs]);

    const [ currentUrl, setCurrentUrl ] = useState(tableUrl);
    const [ selectedOption, setSelectedOption ] = useState(null);

    useEffect(() => {
        const lastOption = selectOptions[selectOptions.length - 1];

        setSelectedOption(lastOption);
    }, [selectOptions]);

    const scrollOnTop = () => {
        const treeWrapper = document.querySelector('[data-wrapper="structure-wrapper"');
        treeWrapper.scrollIntoView(true);
    };

    const switchPageHandler = useCallback(pageParam => {
        const [ baseUrl, queryParams ] = currentUrl.split('?');

        const updatedQueryParams = {
            ...queryString.parse(queryParams),
            ...queryString.parse(pageParam.slice(1))
        };

        const url = baseUrl + '?' + queryString.stringify(updatedQueryParams);

        fetchStructureTable(url, scrollOnTop);
    }, [currentUrl]);

    const selectNestedUser = url => {
        if (!url) return null;

        setCurrentUrl(url);
        fetchStructureTable(url, scrollOnTop);
    };

    const renderLinkCell = (content, rowOptions) => {
        const url = rowOptions ? rowOptions.showFirstLineLink.url : null;
        const hint = rowOptions ? rowOptions.showFirstLineLink.hint : null;

        return (
            <span
                onClick={() => selectNestedUser(url)}
                className={classNames('toplife-structure__login', {
                    'toplife-structure__login--link': url
                })}
            >
                {hint && url ? <Tooltip content={hint} id={url}>{content}</Tooltip> : content}
            </span>
        );
    };

    const renderIconCell = ({ value, hint }) => {
        const iconClasses = [
            'fal',
            value ? 'fa-check' : 'fa-times',
            'toplife-structure__table-icon',
            value
                ? 'toplife-structure__table-icon--green'
                : 'toplife-structure__table-icon--red'
        ];

        return (
            <Tooltip
                id={uuid()}
                content={hint}
            >
                <i className={iconClasses.join(' ')} />
            </Tooltip>
        );
    };

    const tableSettings = useMemo(() => [
        { renderer: renderLinkCell },
        { renderer: renderLinkCell },
        null,
        { renderer: renderIconCell },
        null,
        null,
        null,
        null,
        null
    ], []);

    const onChangeSelectHandler = option => {
        const { value: url } = option;

        if (!url) return;

        setCurrentUrl(url);
        fetchStructureTable(url, [
            scrollOnTop,
            () => setSelectedOption(option)
        ]);
    };

    const transformedBreadcrumbs = useMemo(() => {
        if (!breadcrumbs || breadcrumbs.length < 4) return breadcrumbs;

        const firstBreadcrumb = breadcrumbs[0];
        const lastTwoBreadcrumbs = breadcrumbs.slice(-2);

        return [firstBreadcrumb, { title: '...' }, ...lastTwoBreadcrumbs];
    }, [breadcrumbs]);

    if (!table || !breadcrumbs) return null;

    return (
        <div className="toplife-structure__table-wrapper">
            {!!breadcrumbs.length && (
                <>
                    <ul className="toplife-structure__breadcrumbs">
                        {transformedBreadcrumbs.map(({ title, url, hint }, i) => (
                            <li
                                key={title}
                                className="toplife-structure__breadcrumb"
                            >
                                <span
                                    className={classNames('toplife-structure__breadcrumb-body', {
                                        'toplife-structure__breadcrumb-body--disabled': !url
                                    })}
                                    onClick={url ? () => selectNestedUser(url) : null}
                                >
                                    {hint ? <Tooltip content={hint} id={`title_${i}_hint`}>{title}</Tooltip> : title}
                                </span>

                                {i !== transformedBreadcrumbs.length - 1 && (
                                    <i className="far fa-chevron-right toplife-structure__breadcrumb-icon" />
                                )}
                            </li>
                        ))}
                    </ul>

                    <Select
                        className="toplife-structure__table-select"
                        value={selectedOption}
                        onBlurResetsInput={false}
                        isClearable={false}
                        placeholder="Выбрать"
                        classNamePrefix="active-form-select"
                        noOptionsMessage={() => 'Нет вариантов'}
                        onChange={onChangeSelectHandler}
                        options={selectOptions}
                        isMulti={false}
                        maxMenuHeight={200}
                    />
                </>
            )}

            <Scroller>
                <ReactGridView
                    data={table}
                    tableClassName="toplife-structure__table"
                    showSummary={false}
                    pagerAction={switchPageHandler}
                    settings={tableSettings}
                    beforeRowRenderer={null}
                    afterRowRenderer={null}
                    beforeRowDataGlob={null}
                    afterRowDataGlob={null}
                    showBeforeRow={false}
                    showAfterRow={false}
                    colTypes={COLUMN_TYPES}
                />
            </Scroller>
        </div>
    );
};

StructureTable.propTypes = {
    data: PT.exact({
        table: PT.object,
        breadcrumbs: PT.arrayOf(PT.object)
    }).isRequired,
    fetchStructureTable: PT.func.isRequired,
    tableUrl: PT.string.isRequired
};

export default StructureTable;
