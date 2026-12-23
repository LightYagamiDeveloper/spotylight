import { Kbd as MantineKbd, KbdProps as MantineKbdProps } from '@mantine/core';

export type KbdProps = MantineKbdProps;

export const Kbd = (props: KbdProps) => {
    return <MantineKbd {...props} />;
};
