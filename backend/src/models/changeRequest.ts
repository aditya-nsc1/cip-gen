export interface ChangeRequest {
    id: string;
    title: string;
    description: string;
    impact: string;
    urgency: string;
    status: 'pending' | 'approved' | 'rejected';
    createdAt: Date;
    updatedAt: Date;
}