import { LightningElement, wire } from 'lwc';
import getStats from '@salesforce/apex/HRDashboardController.getStats';
import { refreshApex } from '@salesforce/apex';

const LABELS = { candidates: 'Total Candidates', openJobs: 'Open Jobs', applications: 'Applications', selected: 'Selected', interviews: 'Interviews' };

export default class HrDashboard extends LightningElement {
    tiles = [];
    error;
    result;

    @wire(getStats)
    wired(result) {
        this.result = result;
        const { data, error } = result;
        if (data) {
            this.tiles = Object.keys(LABELS).map((key) => ({ key, label: LABELS[key], value: data[key] }));
            this.error = undefined;
        } else if (error) {
            this.error = error.body?.message;
        }
    }

    handleRefresh() {
        refreshApex(this.result);
    }
}
