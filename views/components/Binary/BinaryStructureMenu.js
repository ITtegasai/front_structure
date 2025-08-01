import React from 'react';
import PT from 'prop-types';

import AlgorithmMenu from './AlgorithmMenu';
import left from '../../../images/left.png';
import right from '../../../images/right.png';

const BinaryStructureMenu = ({ points, algorithmForm, csrf, setAlerts }) => (
    <div className="StructureTree-info">
        <AlgorithmMenu
            form={algorithmForm}
            csrf={csrf}
            setAlerts={setAlerts}
        />

        <div className="StructureTree-points">
            <div className="StructureTree-points--left">
                <div className="StructureTree-points__image">
                    <img src={left} alt="Left" />
                </div>

                <div className="StructureTree-points__bold">{points.left}</div>
                <p className="StructureTree-points__text">Левая структура</p>
            </div>

            <div className="StructureTree-points--right">
                <div className="StructureTree-points__image">
                    <img src={right} alt="Right" />
                </div>

                <div className="StructureTree-points__bold">{points.right}</div>
                <p className="StructureTree-points__text">Правая структура</p>
            </div>
        </div>
    </div>
);

BinaryStructureMenu.propTypes = {
    points: PT.shape({
        left: PT.string,
        right: PT.string
    }).isRequired,
    algorithmForm: PT.object.isRequired,
    csrf: PT.oneOfType([
        PT.bool,
        PT.shape({
            'csrf-param': PT.string,
            'csrf-token': PT.string
        })
    ]).isRequired,
    setAlerts: PT.func.isRequired
};

export default BinaryStructureMenu;
