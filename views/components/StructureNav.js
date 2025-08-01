import React, { useCallback } from 'react';
import { NavLink } from 'react-router-dom';
import PT from 'prop-types';

const StructureNav = ({ structureTabs, isBinary }) => {
    const isActive = useCallback(() => isBinary, [isBinary]);

    return (
        <div className="StructureNav">
            <NavLink
                activeClassName="StructureNav__item--active"
                className="StructureNav__item"
                to="/office/structures/personal/tree"
                exact
            >
                Линейная структура
            </NavLink>

            {
                structureTabs &&
                    structureTabs.map(({ id, title }) => (
                        <NavLink
                            activeClassName="StructureNav__item--active"
                            className="StructureNav__item"
                            to={`/office/structures/binar/tree?structure_id=${id}`}
                            key={`officeStructures-${id}`}
                            isActive={isActive}
                        >
                            {title}
                        </NavLink>
                    ))
            }
        </div>
    );
};

StructureNav.propTypes = {
    structureTabs: PT.array,
    isBinary: PT.bool.isRequired
};

export default StructureNav;
