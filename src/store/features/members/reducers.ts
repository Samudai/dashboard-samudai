import { PayloadAction } from '@reduxjs/toolkit';
import { MemberSliceState } from './state';
import { MemberResponse } from '@samudai_xyz/gateway-consumer-types';

const reducers = {
    addMember: (state: MemberSliceState, { payload }: PayloadAction<MemberResponse>) => {
        state.membersDetail.push({ ...payload });
    },
};

export default reducers;
