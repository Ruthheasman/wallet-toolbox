import { BlockHeader } from '../../services/chaintracker/chaintracks/BlockHeaderApi';
import { Monitor } from '../Monitor';
import { WalletMonitorTask } from './WalletMonitorTask';
export declare class TaskNewHeader extends WalletMonitorTask {
    triggerMsecs: number;
    static taskName: string;
    header?: BlockHeader;
    constructor(monitor: Monitor, triggerMsecs?: number);
    getHeader(): Promise<BlockHeader>;
    trigger(nowMsecsSinceEpoch: number): {
        run: boolean;
    };
    runTask(): Promise<string>;
}
//# sourceMappingURL=TaskNewHeader.d.ts.map