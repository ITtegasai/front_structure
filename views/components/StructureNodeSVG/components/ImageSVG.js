import React from 'react';
import PT from 'prop-types';

import defaultUserPhoto from '../../../../images/default-user-photo.svg';

const ImageSVG = ({
    id,
    isRootNode,
    isEmptyNode,
    isVertical,
    photo,
    fetchStructureHandler,
    setShowImageTooltip
}) => {
    if (photo) {
        return (
            <>
                <rect
                    id={`shape-${id}`}
                    transform={
                        isRootNode && !isVertical
                            ? 'translate(0,265)'
                            : 'translate(0,0)'
                    }
                    width="100"
                    height="100"
                    x="-50"
                    y={
                        isRootNode
                            ? -110
                            : isVertical
                                ? 30
                                : -75
                    }
                    rx="6"
                    ry="6"
                    style={{ cursor: isEmptyNode ? 'inherit' : 'pointer' }}
                />

                <pattern
                    id={`image-${id}`}
                    patternUnits="userSpaceOnUse"
                    width="100"
                    height="100"
                    x="-50"
                    y={
                        isRootNode
                            ? -10
                            : isVertical
                                ? -170
                                : -175
                    }
                >
                    <image
                        href={photo}
                        width="100"
                        height="100"
                        preserveAspectRatio="xMidYMid slice"
                    />
                </pattern>

                <use
                    href={`#shape-${id}`}
                    fill={`url(#image-${id})`}
                    onDoubleClick={fetchStructureHandler}
                    onMouseDown={e => e.preventDefault()}
                    onMouseOver={() => setShowImageTooltip(true)}
                    onMouseOut={() => setShowImageTooltip(false)}
                />
            </>
        );
    }

    return (
        <>
            <rect
                transform={
                    isRootNode && !isVertical
                        ? 'translate(0,265)'
                        : 'translate(0,0)'
                }
                width="100"
                height="100"
                x="-50"
                y={
                    isRootNode
                        ? -110
                        : isVertical
                            ? 30
                            : -75
                }
                rx="6"
                ry="6"
                style={{ cursor: isEmptyNode ? 'inherit' : 'pointer' }}
                strokeWidth="0"
                stroke="#d8d9db"
                onDoubleClick={fetchStructureHandler}
                onMouseDown={e => e.preventDefault()}
                onMouseOver={() => setShowImageTooltip(true)}
                onMouseOut={() => setShowImageTooltip(false)}
            />
    
            <rect
                id={`shape-default-${id}`}
                x="-25"
                y={
                    isVertical
                        ? isRootNode
                            ? -85
                            : 55
                        : isRootNode
                            ? 180
                            : -50
                }
                width="50"
                height="50"
                rx="3"
                ry="3"
                style={{ cursor: isEmptyNode ? 'inherit' : 'pointer' }}
            />
    
            <pattern
                id={`image-default-${id}`}
                patternUnits="userSpaceOnUse"
                width="50"
                height="50"
                x="-25"
                y={
                    isVertical
                        ? isRootNode
                            ? 14.5
                            : 4.5
                        : isRootNode
                            ? 29.5
                            : 49.5
                }
            >
                <image
                    href={defaultUserPhoto}
                    width="50"
                    height="50"
                    preserveAspectRatio="xMidYMid slice"
                />
            </pattern>
    
            <use
                href={`#shape-default-${id}`}
                fill={`url(#image-default-${id})`}
                onDoubleClick={fetchStructureHandler}
                onMouseDown={e => e.preventDefault()}
                onMouseOver={() => setShowImageTooltip(true)}
                onMouseOut={() => setShowImageTooltip(false)}
            />
        </>
    );
}

ImageSVG.propTypes = {
    id: PT.string.isRequired,
    isRootNode: PT.bool.isRequired,
    isEmptyNode: PT.bool.isRequired,
    isVertical: PT.bool.isRequired,
    photo: PT.string,
    fetchStructureHandler: PT.func.isRequired,
    setShowImageTooltip: PT.func.isRequired
};

export default ImageSVG;
