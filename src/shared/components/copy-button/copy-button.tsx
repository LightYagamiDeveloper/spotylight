import {
    CopyButton as MantineCopyButton,
    CopyButtonProps as MantineCopyButtonProps,
} from '@mantine/core';

export type CopyButtonProps = MantineCopyButtonProps;

export const CopyButton = ({ children, ...props }: CopyButtonProps) => {
    return <MantineCopyButton {...props}>{children}</MantineCopyButton>;
};
