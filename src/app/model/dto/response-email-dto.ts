export interface ResponseEMailDTOModel {
    exitoso: any;
    mensaje: any;
    correosEnviados: any;
    correosNoEnviados: any;
    campaignId?: string;
    status?: string;
    notifications?: { index: number; notificationId: string; recipient: string }[];
}
