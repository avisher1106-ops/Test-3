export interface Group {
    id: number;
    name: string;
}
export interface Meeting {
    id: number;
    group_id: number;
    title: string;
    start_time: string;
    end_time: string;
    location: string;
    notes: string;
}
export interface MeetingFormData {
    group_id: number | '';
    title: string;
    start_time: string;
    end_time: string;
    location: string;
    notes: string;
}
//# sourceMappingURL=types.d.ts.map