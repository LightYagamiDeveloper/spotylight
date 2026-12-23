import { Portal as MantinePortal, PortalProps as MantinePortalProps } from '@mantine/core';

export type PortalProps = MantinePortalProps;

export const Portal = ({ children, ...props }: PortalProps) => {
    return <MantinePortal {...props}>{children}</MantinePortal>;
};
