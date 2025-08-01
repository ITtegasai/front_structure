import { useEffect, useCallback, useState } from 'react';
import cloneDeep from 'lodash/cloneDeep';
import qs from 'qs';
import queryString from 'query-string';

import sendRequest, { errorHandler, registerGlobalEvents, removeGlobalEvents } from '../../common/funcs/sendRequest';
import { history } from '../../../../project/store';

const STRUCTURES_EVENT = 'structures';
const STRUCTURE_TREE = 'STRUCTURES/STRUCTURE_TREE';
const STRUCTURE_TABLE = 'STRUCTURES/STRUCTURE_TABLE';
const STRUCTURE_TREE_AND_TABLE = 'STRUCTURES/STRUCTURE_TREE_AND_TABLE';
const STRUCTURE_DEPTH = 'STRUCTURES/STRUCTURE_DEPTH';
export const STRUCTURE_SEARCH = 'STRUCTURES/STRUCTURE_SEARCH';
const STRUCTURE_NESTED_NODES = 'STRUCTURES/STRUCTURE_NESTED_NODES';

export const useStructureEvent = ({ initialStructure, initialFormData, tableUrl }) => {
    const [ structure, setStructure ] = useState(initialStructure);
    const [ structureView, setStructureView ] = useState('table');
    const [ structureDepth, setStructureDepth ] = useState(4);
    const [ searchValue, setSearchValue ] = useState('');
    const [ searchedStructures, setSearchedStructures ] = useState(null);
    const [ openedNodesData, setOpenedNodesData ] = useState([]);
    const [ isFullScreen, setIsFullScreen ] = useState(false);
    const [ filterFormData, setFilterFormData ] = useState(initialFormData);
    const [ pageScroll, setPageScroll ] = useState(0);
    const [ showLoader, setShowLoader ] = useState(false);
    const [ structureTable, setStructureTable ] = useState({
        table: null,
        breadcrumbs: null
    });

    const setStructuresEvent = useCallback((response, type, additionalData) => {
        const {
            UsersTree,
            ListReactView,
            ActiveReactForm,
            usersFirstLine,
            usersFirstLineBreadcrumbs
        } = response.viewData;

        switch (type) {
            case STRUCTURE_TREE: {
                const { openedNodes, centerTree } = additionalData;

                setStructure(UsersTree);

                if (openedNodes.length) setOpenedNodesData([]);
                if (centerTree) centerTree();

                setFilterFormData(ActiveReactForm);
                return setSearchedStructures(null);
            }

            case STRUCTURE_TABLE: {
                const { onSuccess } = additionalData;
                const { GridReactView } = usersFirstLine;

                if (onSuccess) {
                    // several 'success' functions could be passed
                    const successFns = Array.isArray(onSuccess) ? onSuccess : [onSuccess];

                    for (const successFn of successFns) {
                        if (typeof onSuccess !== 'function') continue;

                        successFn();
                    }
                }

                return setStructureTable({
                    table: GridReactView,
                    breadcrumbs: usersFirstLineBreadcrumbs
                });
            }

            case STRUCTURE_TREE_AND_TABLE: {
                const { tree, activeForm, openedNodes } = additionalData;
                const { GridReactView } = usersFirstLine;

                setShowLoader(false);
                setStructure(tree);

                if (openedNodes.length) setOpenedNodesData([]);

                setFilterFormData(activeForm);
                setStructureTable({
                    table: GridReactView,
                    breadcrumbs: usersFirstLineBreadcrumbs
                });
                return setSearchedStructures(null);
            }

            case STRUCTURE_DEPTH: {
                setStructureDepth(additionalData.depth || 4);
                setStructure(UsersTree);
                return setOpenedNodesData([]);
            }

            case STRUCTURE_SEARCH: {
                return setSearchedStructures(ListReactView);
            }

            case STRUCTURE_NESTED_NODES: {
                let isModified = false;

                function modifyTree(currentNode, newNode) {
                    if (currentNode.id === newNode.id) {
                        isModified = true;
                        manageOpenedNodesData(currentNode);

                        return currentNode.childs = newNode.childs;
                    }
            
                    // TODO: maybe I should add stop mechanism to the cycle below
                    // need more nodes in structure to test this
                    if (isModified) return;
            
                    for (const childNode of currentNode.childs) {
                        modifyTree(childNode, newNode);
                    }
                }

                const clonedStructure = cloneDeep(additionalData.prevStructure);

                modifyTree(clonedStructure.tree, UsersTree.tree);
                return setStructure(clonedStructure);
            }

            default: return;
        }
    }, [structure]);

    useEffect(() => {
        registerGlobalEvents(STRUCTURES_EVENT, setStructuresEvent);

        sendRequest({
            url: tableUrl,
            type: STRUCTURE_TABLE,
            onLoading: setShowLoader
        });

        return () => removeGlobalEvents(STRUCTURES_EVENT);
    }, []);

    useEffect(() => {
        if (isFullScreen) return;

        window.scrollTo(0, pageScroll);
    }, [isFullScreen]);

    const manageOpenedNodesData = useCallback(({ id, childs }, nestedChildrenIds = []) => {
        const hasNode = openedNodesData.some(node => node.id === id);

        if (hasNode) {
            nestedChildrenIds.push(id);
        }

        setOpenedNodesData(prevState => {
            return hasNode
                ? prevState.filter(node => !nestedChildrenIds.includes(node.id))
                : [...prevState, { id, prevChilds: childs }]
        });
    }, [openedNodesData]);

    const toggleFullScreenHandler = useCallback(() => {
        if (!isFullScreen) {
            const { scrollTop } = document.documentElement;

            setPageScroll(scrollTop);
        }

        if (document.body.classList.contains('fullscreen')) {
            setIsFullScreen(false);
        } else {
            setIsFullScreen(true);
        }

        document.body.classList.toggle('fullscreen');
    }, [pageScroll, isFullScreen]);

    const fetchStructure = useCallback((url, centerTree) => {
        sendRequest({
            url,
            type: STRUCTURE_TREE,
            additionalData: {
                centerTree,
                openedNodes: openedNodesData
            },
            onLoading: setShowLoader
        });
    }, [structure, openedNodesData]);

    const fetchStructureTable = (url, onSuccess) => {
        sendRequest({
            url,
            type: STRUCTURE_TABLE,
            onLoading: setShowLoader,
            additionalData: { onSuccess }
        });
    };

    const fetchStructureTreeAndTable = useCallback(treeUrl => {
        setShowLoader(true);

        sendRequest({
            url: treeUrl,
            isCustom: true
        })
            .then(response => {
                // something went wrong?
                if (!response.data) return;

                const {
                    UsersTree,
                    ActiveReactForm,
                    tableLink
                } = response.data.viewData;

                sendRequest({
                    url: tableLink.url,
                    type: STRUCTURE_TREE_AND_TABLE,
                    additionalData: {
                        tree: UsersTree,
                        activeForm: ActiveReactForm,
                        openedNodes: openedNodesData
                    }
                });
            })
            .catch(errorHandler);
    }, [structure, openedNodesData]);

    const changeStructureView = useCallback(view => {
        setStructureView(view);
    }, []);

    const changeStructureDepth = useCallback(depthLevel => {
        const depthParam = `PersonalSearch[level]=${depthLevel}`;

        sendRequest({
            url: `/office/structures/personal/tree?${depthParam}`,
            type: STRUCTURE_DEPTH,
            additionalData: {
                depth: depthLevel
            }
        });
    }, [searchValue]);

    const searchStructures = useCallback(url => {
        sendRequest({
            url,
            type: STRUCTURE_SEARCH,
            onLoading: setShowLoader
        });
    }, [searchValue]);

    const openNestedNodes = useCallback(link => {
        const { fields } = filterFormData;

        const formValues = fields.reduce((accum, { name, value }) => {
            accum[name] = value;

            return accum;
        }, {});

        const [ baseUrl, params ] = link.split('?');

        const queryData = {
            ...queryString.parse(params),
            ...formValues
        };

        const queryParams = '?' + qs.stringify(queryData, { encode: true });

        sendRequest({
            url: baseUrl + queryParams,
            type: STRUCTURE_NESTED_NODES,
            additionalData: {
                prevStructure: structure
            }
        });
    }, [structure, filterFormData]);
    
    const closeNestedNodes = useCallback(openedNode => {
        const { id, prevChilds } = openedNode;

        // these ids are needed for closing nested nodes,
        // when their parent is closed
        function getNestedChildrenIds(structure) {
            for (const child of structure.childs) {
                nestedChildrenIds.push(child.id);

                if (child.childs.length) {
                    getNestedChildrenIds(child);
                }
            }
        }

        const nestedChildrenIds = [];
        let isModified = false;

        function modifyTree(currentNode, nodeId, prevChildren) {
            if (currentNode.id === nodeId) {
                isModified = true;

                getNestedChildrenIds(currentNode);

                return currentNode.childs = prevChildren;
            }
    
            // TODO: maybe I should add stop mechanism to the cycle below
            // need more nodes in structure to test this
            if (isModified) return;
    
            for (const childNode of currentNode.childs) {
                modifyTree(childNode, nodeId, prevChildren);
            }
        }

        const clonedTree = cloneDeep(structure.tree);

        modifyTree(clonedTree, id, prevChilds);
        manageOpenedNodesData(openedNode, nestedChildrenIds);

        setStructure(prevState => ({
            ...prevState,
            tree: clonedTree
        }));
    }, [structure]);

    const filterByMarketingAndActivity = useCallback(formValues => {
        const { pathname } = history.location;
        const rootNode = structure.tree;

        const queryData = {
            ...formValues,
            'PersonalSearch[level]': structureDepth,
            user_id: rootNode.id
        };

        const queryParams = '?' + qs.stringify(queryData, { encode: true });

        sendRequest({
            url: pathname + queryParams,
            type: STRUCTURE_TREE,
            additionalData: {
                openedNodes: openedNodesData
            },
            onLoading: setShowLoader
        });
    }, [structure, structureDepth, openedNodesData]);

    return {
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
        fetchStructure,
        fetchStructureTable,
        fetchStructureTreeAndTable,
        filterByMarketingAndActivity,
        structureTable
    };
};
