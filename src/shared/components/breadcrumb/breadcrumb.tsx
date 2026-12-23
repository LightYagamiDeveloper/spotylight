import {
    Breadcrumbs as MantineBreadcrumbs,
    BreadcrumbsProps as MantineBreadcrumbsProps,
} from '@mantine/core';

type BreadcrumbProps = MantineBreadcrumbsProps;

export const Breadcrumb = ({ children, ...props }: BreadcrumbProps) => {
    return <MantineBreadcrumbs {...props}>{children}</MantineBreadcrumbs>;
};
