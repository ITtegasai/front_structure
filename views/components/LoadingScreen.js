import React from 'react';
import { createPortal } from 'react-dom';
import PT from 'prop-types';

import Loader from '../../../layouts/jsx/Loader/Loader';

const LoadingScreen = ({ show }) => {
    if (!show) return null;

    return createPortal(
        <Loader
            type="office"
            backdropClass="loading-screen"
            iconClass="loading-screen__icon"
        />,
        document.getElementById('modal-root')
    );
};

LoadingScreen.propTypes = {
    show: PT.bool.isRequired
};

export default LoadingScreen;
