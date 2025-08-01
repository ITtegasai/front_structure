import React from 'react';
import PT from 'prop-types';

import Structure from '../../views/Structure';
import OfficeLayout from '../../../layouts/jsx/OfficeLayout/OfficeLayout';
import '../../_styles.scss';
import '../../../office/_styles.scss';
import '../../../layouts/styles/parts/admin.scss';
import '../../../layouts/styles/parts/main.scss';
import '../../../layouts/styles/parts/office.scss';

const TOOLTIPS = {
    view: 'Удобное отображение структуры можно выбрать с помощью радиокнопок',
    search: 'Чтобы найти пользователя, введите его IP, имя или фамилию',
    depth: 'Количество уровней глубины структуры'
};

const DefaultLayout = ({
    pageData: {
        csrf,
        layoutData: {
            ReactNavigation,
            photoUrl,
            ProfileMenuReactWidget: { items },
            links,
            footer
        },
        viewData: {
            breadcrumbs,
            ActiveReactForm,
            submitButton,
            UsersTree,
            title,
            tableLink
        }
    }
}) => (
    <OfficeLayout
        photoUrl={photoUrl}
        title={title}
        links={links}
        footer={footer}
        breadcrumbs={breadcrumbs}
        subMenuItems={items}
        navItems={ReactNavigation}
    >
        <Structure
            submitButton={submitButton}
            initialStructure={UsersTree}
            initialFormData={ActiveReactForm}
            tooltips={TOOLTIPS}
            csrf={csrf}
            tableUrl={tableLink.url}
        />
    </OfficeLayout>
);

DefaultLayout.propTypes = {
    pageData: PT.shape({
        csrf: PT.oneOfType([
            PT.bool,
            PT.exact({
                'csrf-param': PT.string,
                'csrf-token': PT.string
            }).isRequired
        ]),
        layoutData: PT.shape({
            referralLink: PT.string,
            ReactNavigation: PT.object,
            photoUrl: PT.string,
            ProfileMenuReactWidget: PT.shape({
                items: PT.array
            }).isRequired
        }).isRequired,
        viewData: PT.shape({
            breadcrumbs: PT.array,
            ActiveReactForm: PT.object,
            UsersTree: PT.object,
            tableLink: PT.exact({
                url: PT.string
            }).isRequired
        }).isRequired
    }).isRequired
};

export default DefaultLayout;
