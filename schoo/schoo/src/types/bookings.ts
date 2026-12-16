export interface booking{
    id:string;
    studentName:string;
   instructor:string;
    date:string;
    time:string;
    status:"confirmed"|"cancelled"|"completed"
}
