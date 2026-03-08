export type ChangeRequest = {
    id: string;
    title: string;
    description: string;
    impact: string;
    urgency: string;
    status: 'pending' | 'approved' | 'rejected';
    createdAt: Date;
    updatedAt: Date;
};

export type CIPResponse = {
    success: boolean;
    message: string;
    data?: ChangeRequest;
};

export type CreateCIPRequest = {
    title: string;
    description: string;
    impact: string;
    urgency: string;
};