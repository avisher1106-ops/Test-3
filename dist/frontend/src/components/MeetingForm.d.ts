import type { Group, MeetingFormData } from '../types';
interface Props {
    groups: Group[];
    initial: MeetingFormData;
    onSubmit: (data: MeetingFormData) => Promise<void>;
    requireFutureStart?: boolean;
    submitLabel?: string;
}
export default function MeetingForm({ groups, initial, onSubmit, requireFutureStart, submitLabel }: Props): any;
export {};
//# sourceMappingURL=MeetingForm.d.ts.map