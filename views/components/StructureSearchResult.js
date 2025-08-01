import React, { useCallback } from 'react';
import PT from 'prop-types';
import uuid from 'uuid/v1';

import ReactGridView from '../../../common/views/ReactGridView';
import Tooltip from '../../../layouts/jsx/Tooltip/Tooltip';
import Scroller from '../../../layouts/jsx/Scroller/scroller';

const StructureSearchResult = ({
    searchValue,
    fetchStructureTreeAndTable,
    searchedStructures,
    searchStructures
}) => {
    const transformIntoGridViewData = useCallback(listViewData => {
        if (!listViewData) return null;
        
        if (listViewData.items && listViewData.items.tableHeader && listViewData.items.tableBody) {
            return listViewData;
        }

        const gridViewData = {
            ...listViewData,
            items: {
                caption: false,
                tableHeader: [
                    'IP',
                    'Имя Фамилия',
                    'Уровень',
                    'Активность',
                    'ЛО, самостоятельно',
                    'ЛО, SSS',
                    'Маркетинг',
                    'Телефон',
                    'Email'
                ],
                tableBody: null,
                tableFooter: false
            }
        };

        if (Array.isArray(listViewData.items)) {
            gridViewData.items.tableBody = listViewData.items.map(item => {
                const {
                    link,
                    username,
                    first_name,
                    last_name,
                    level,
                    phone,
                    email,
                    mainPoints,
                    sssPoints,
                    marketingInfo = '',
                    activity,
                    isActiveInMarketing
                } = item;

                const fullName = (first_name || '') + (last_name ? ` ${last_name}` : '');
                
                return {
                    row: [
                        { link, username },
                        fullName,
                        level,
                        { activity, isActive: isActiveInMarketing },
                        mainPoints,
                        sssPoints || '-',
                        marketingInfo,
                        phone || '-',
                        email || '-'
                    ]
                };
            });
        } else if (typeof listViewData.items === 'string') {
            gridViewData.items.tableBody = listViewData.items;
        }

        return gridViewData;
    }, []);

    const tablePaginationHandler = useCallback(queryParams => {
        const baseUrl = '/office/structures/personal/search';
        const searchParam = `PersonalSearch[query]=${searchValue}`;
        const pageIndex = queryParams.indexOf('page');
        const pageNumber = +queryParams.slice(pageIndex).split('=')[1];

        searchStructures(`${baseUrl}?${searchParam}&page=${pageNumber}`);
    }, [searchValue]);

    const renderUserCell = useCallback(({ link, username }) => {
        return (
            <span
                className="toplife-structure__search-link"
                onClick={() => fetchStructureTreeAndTable(link)}
            >
                {username}
            </span>
        );
    }, []);

    const renderIconCell = useCallback(({ activity, isActive }) => {
        const iconClasses = [
            'fal',
            isActive ? 'fa-check' : 'fa-times',
            'toplife-structure__table-icon',
            isActive
                ? 'toplife-structure__table-icon--green'
                : 'toplife-structure__table-icon--red'
        ];

        return (
            <Tooltip
                id={uuid()}
                content={activity}
            >
                <i className={iconClasses.join(' ')} />
            </Tooltip>
        );
    }, []);

    return (
        <Scroller>
            <ReactGridView
                data={transformIntoGridViewData(searchedStructures)}
                pagerAction={tablePaginationHandler}
                settings={[
                    {
                        renderer: renderUserCell
                    },
                    null,
                    null,
                    {
                        renderer: renderIconCell
                    },
                    null,
                    null,
                    null,
                    null,
                    null
                ]}
                btnDefautOnClick={() => {}}
                showSummary={false}
                beforeRowRenderer={null}
                afterRowRenderer={null}
                beforeRowDataGlob={null}
                afterRowDataGlob={null}
                showBeforeRow={false}
                showAfterRow={false}
                tableClassName="toplife-structure__search-table"
                colTypes={['custom', 'str', 'str', 'custom', 'str', 'str', 'str', 'str', 'str']}
            />
        </Scroller>
    );
};

StructureSearchResult.propTypes = {
    searchValue: PT.string.isRequired,
    searchedStructures: PT.shape({
        summary: PT.oneOfType([
            PT.string,
            PT.bool
        ]),
        items: PT.oneOfType([
            PT.arrayOf(PT.exact({
                activity: PT.string,
                email: PT.string,
                facebook: PT.string,
                first_name: PT.string,
                id: PT.number,
                instagram: PT.string,
                last_name: PT.string,
                level: PT.number,
                link: PT.string,
                isActiveInMarketing: PT.bool,
                mainPoints: PT.string,
                marketingInfo: PT.string,
                phone: PT.string,
                photo: PT.string,
                sssPoints: PT.string,
                telegram: PT.string,
                twitter: PT.string,
                username: PT.string,
                viber: PT.string,
                whatsapp: PT.string
            })),
            PT.string
        ]),
        pager: PT.oneOfType([
            PT.shape({
                totalCount: PT.number,
                limit: PT.number,
                currentPage: PT.number,
                totalPages: PT.number
            }),
            PT.string
        ]).isRequired
    }),
    searchStructures: PT.func.isRequired,
    fetchStructureTreeAndTable: PT.func.isRequired
};

export default StructureSearchResult;
