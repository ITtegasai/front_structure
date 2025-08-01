import React, { useCallback, useState } from 'react';
import PT from 'prop-types';

import ImageSVG from './components/ImageSVG';
import UserNameSVG from './components/UserNameSVG';
import QualificationBarSVG from './components/QualificationBarSVG';
import ToggleButtonSVG from './components/ToggleButtonSVG';
import InfoTooltipSVG from './components/InfoTooltipSVG';
import QualificationTooltipSVG from './components/QualificationTooltipSVG';
import ImageTooltipSVG from './components/ImageTooltipSVG';
import DropShadowSVG from './components/DropShadowSVG';
import { history } from '../../../../../../project/store';
import { capitalize } from '../../../../common/funcs/capitalize';

const StructureNodeSVG = ({
    transform,
    nodeData,
    sizes,
    isRootNode,
    isEmptyNode,
    depth,
    orientation,
    openedNodesData,
    openNestedNodes,
    closeNestedNodes,
    fetchStructure,
    centerTree
}) => {
    const [ showImageTooltip, setShowImageTooltip ] = useState(false);
    const [ showInfoTooltip, setShowInfoTooltip ] = useState(false);
    const [ showQualificationTooltip, setShowQualificationTooltip ] = useState(false);
    
    const openedNode = openedNodesData.find(node => node.id === nodeData.id);
    const isOpen = !!openedNode;

    const fetchStructureHandler = useCallback(() => {
        if (!nodeData.id) return;
        
        const { pathname } = history.location;

        const depthParam = `PersonalSearch[level]=${depth}`;

        const url = `${pathname}?user_id=${nodeData.id}&${depthParam}`

        fetchStructure(url, centerTree);
    }, [depth]);

    const toggleNodeTreeHandler = useCallback(e => {
        e.stopPropagation();

        if (isOpen) return closeNestedNodes(openedNode);

        const depthParam = `PersonalSearch[level]=${depth}`;

        openNestedNodes(`${link}&${depthParam}`);
    }, [isOpen, openedNode]);

    const getShortFullName = useCallback((firstName, lastName, name) => {
        if (!firstName || !lastName) return name;

        const surname = lastName.length > 9 ? `${lastName.slice(0, 9)}...` : lastName;

        return `${firstName[0]}. ${surname}`;
    }, []);

    const {
        qualification,
        qualificationLevel,
        qualificationsMaxLevel,
        photo,
        username,
        nodeId,
        link,
        first_name,
        last_name,
        showLink,
        rank,
        isActiveInMarketing,
        disabled,
        marketingInfo
    } = nodeData;

    const isVertical = orientation === 'vertical';

    let nodeColor;
    let textColor = '#fff';

    if (disabled) {
        nodeColor = '#dbdfe7';
        textColor = '#3d4339';
    } else {
        nodeColor = isActiveInMarketing ? '#2CC734' : '#2FAFFF';
    }

    return (
        <>
            <DropShadowSVG id={nodeId} />

            <rect
                {...sizes}
                strokeWidth=".5"
                stroke={nodeColor}
                fill={nodeColor}
                rx="8"
                ry="8"
                filter={`url(#dropshadow-${nodeId})`}
            />

            <ImageSVG
                id={nodeId}
                isRootNode={isRootNode}
                isEmptyNode={isEmptyNode}
                isVertical={isVertical}
                photo={photo}
                fetchStructureHandler={fetchStructureHandler}
                setShowImageTooltip={setShowImageTooltip}
            />

            <UserNameSVG
                nodeColor={nodeColor}
                textColor={textColor}
                userName={getShortFullName(capitalize(first_name), capitalize(last_name), username)}
                isRootNode={isRootNode}
                isEmptyNode={isEmptyNode}
                isVertical={isVertical}
                setShowInfoTooltip={setShowInfoTooltip}
            />

            <QualificationBarSVG
                isRootNode={isRootNode}
                isVertical={isVertical}
                isEmptyNode={isEmptyNode}
                qualificationLevel={qualificationLevel}
                qualificationsMaxLevel={qualificationsMaxLevel}
                setShowQualificationTooltip={setShowQualificationTooltip}
            />

            {showLink && (
                <ToggleButtonSVG
                    isOpen={isOpen}
                    isRootNode={isRootNode}
                    isVertical={isVertical}
                    toggleNodeTree={toggleNodeTreeHandler}
                />
            )}

            {!isEmptyNode && showImageTooltip && (
                <ImageTooltipSVG
                    userName={getShortFullName(first_name, last_name, username)}
                    isRootNode={isRootNode}
                    isVertical={isVertical}
                />
            )}

            {!isEmptyNode && showInfoTooltip && (
                <InfoTooltipSVG
                    transform={transform}
                    isRootNode={isRootNode}
                    isVertical={isVertical}
                    nodeData={nodeData}
                />
            )}

            {!isEmptyNode && showQualificationTooltip && (
                <QualificationTooltipSVG
                    isRootNode={isRootNode}
                    isVertical={isVertical}
                    rank={rank}
                />
            )}
        </>
    );
};

StructureNodeSVG.propTypes = {
    transform: PT.string,
    nodeData: PT.shape({
        nodeId: PT.string,
        showLink: PT.bool,
        link: PT.string,
        photo: PT.string,
        username: PT.string,
        phone: PT.string,
        viber: PT.string,
        whatsapp: PT.string,
        twitter: PT.string,
        instagram: PT.string,
        facebook: PT.string,
        package: PT.string,
        endDate: PT.string,
        volumes: PT.exact({
            left: PT.oneOfType([
                PT.string,
                PT.number
            ]),
            right: PT.oneOfType([
                PT.string,
                PT.number
            ])
        }),
        qualification: PT.string,
        qualificationLevel: PT.number,
        qualificationsMaxLevel: PT.string,
        activity: PT.number,
        childs: PT.array,
        rank: PT.exact({
            label: PT.string,
            value: PT.string
        }),
        registrationDate: PT.exact({
            label: PT.string,
            value: PT.string
        }),
        marketingInfo: PT.string,
        sssPoints: PT.exact({
            label: PT.string,
            value: PT.string
        }),
        mainPoints: PT.exact({
            label: PT.string,
            value: PT.string,
            show: PT.bool
        }),
        isActiveInMarketing: PT.bool,
        disabled: PT.bool
    }),
    sizes: PT.object,
    isRootNode: PT.bool,
    isEmptyNode: PT.bool
};

export default StructureNodeSVG;
