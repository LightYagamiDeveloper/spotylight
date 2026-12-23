import { useTranslation } from 'react-i18next';

import { Select, SelectProps } from '/@/shared/components/select/select';

export type YesNoSelectProps = SelectProps;

export const YesNoSelect = ({ ...props }: YesNoSelectProps) => {
    const { t } = useTranslation();

    return (
        <Select
            clearable
            data={[
                {
                    label: t('common.no'),
                    value: 'false',
                },
                {
                    label: t('common.yes'),
                    value: 'true',
                },
            ]}
            {...props}
        />
    );
};
