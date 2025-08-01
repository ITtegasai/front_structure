import React, { useState, useMemo, useCallback, Fragment } from 'react';
import PT from 'prop-types';

import sendRequest, { errorHandler } from '../../../../common/funcs/sendRequest';
import { history } from '../../../../../../project/store';

const AlgorithmMenu = ({ form, csrf, setAlerts }) => {
    const [ activeRadio, setActiveRadio ] = useState(form.fields[0].value);

    const changeAlgorithm = useCallback(e => {
        const { pathname, search } = history.location;

        const fullUrl = pathname + search;
        const id = fullUrl.split('/').slice(-1)[0];
        const url = `/office/structures/binar/${id}`;

        const { name, value } = e.target;

        const bodyData = new FormData();
        bodyData.append(name, value);

        if (csrf) {
            const csrfParam = csrf['csrf-param'];
            const csrfToken = csrf['csrf-token'];

            bodyData.append(csrfParam, csrfToken);
        }

        sendRequest({
            url,
            method: 'POST',
            data: bodyData,
            isCustom: true
        }).then(({ data }) => {
            const [ radioButton ] = data.viewData.ActiveReactForm.fields;

            setAlerts(data.alerts);
            setActiveRadio(radioButton.value);
        }).catch(errorHandler);
    }, []);

    const radioButtons = useMemo(() => [
        {
            value: 'binarDefault',
            label: 'Автоматический'
        },
        {
            value: 'binarLeft',
            label: 'В левую ветку'
        },
        {
            value: 'binarRight',
            label: 'В правую ветку'
        }
    ], [activeRadio]);

    return (
        <div className="wrapper-title">
            <span className="title">Алгоритм построения структуры</span>

            <div className="radio-wrapper">
                {radioButtons.map(({ value, label }) => (
                    <Fragment key={value}>
                        <input
                            type="radio"
                            name="AlgorithmSettingForm[algorithm]"
                            value={value}
                            checked={activeRadio === value}
                            onChange={changeAlgorithm}
                            id={value}
                        />
        
                        <label htmlFor={value}>{label}</label>
                    </Fragment>
                ))}
            </div>
        </div>
    );
};

AlgorithmMenu.propTypes = {
    form: PT.object.isRequired,
    csrf: PT.oneOfType([
        PT.bool,
        PT.shape({
            'csrf-param': PT.string,
            'csrf-token': PT.string
        })
    ]).isRequired,
    setAlerts: PT.func.isRequired
};

export default AlgorithmMenu;
