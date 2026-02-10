import cds from '@sap/cds';
import { simpleFormat } from '../logger/formatter.js';

const logger = cds.log('cds-sayhello');
logger.setFormat(simpleFormat);

export default function sayHello(req: cds.Request): string {
    const { name } = req.data as { name: string };
    logger.info(`sayHello action called with name: ${name}`);

    // Example logic: return a greeting message
    return `Your CAP service responded with "Hello ${name || 'Guest'}!"`;
}
