import cds from '@sap/cds';

// the current default:
const format = (id: string, level: number, ...args: any[]) => [ `[\x1b[38;5;208m${id}\x1b[0m]`, '-', ...args ]

const logger = cds.log('cds-service').setFormat(format)

export class Service extends cds.ApplicationService {
    async init() {
        this.on('sayHello', async (req) => {
            const { name } = req.data;
            logger.info(`sayHello action called with name: ${name}`);
            // Example logic: return a greeting message
            return `Your CAP service responded with "Hello ${name || 'Guest'}!"`;
        });

        await super.init();

        logger.info('Service initialized', { service: this.name });
    }
}
