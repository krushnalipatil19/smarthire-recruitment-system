import { LightningElement, wire } from 'lwc';
import { updateRecord } from 'lightning/uiRecordApi';
import { refreshApex } from '@salesforce/apex';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import getApplications from '@salesforce/apex/PipelineController.getApplications';

const STATUSES = ['Applied', 'Under Review', 'Shortlisted', 'Interview Scheduled', 'Selected', 'Rejected'];

export default class ApplicationPipeline extends LightningElement {
    result;
    columns = [];
    options = STATUSES.map((s) => ({ label: s, value: s }));
    dragId;

    @wire(getApplications)
    wired(result) {
        this.result = result;
        if (result.data) {
            this.columns = STATUSES.map((status) => {
                const cards = result.data.filter((a) => a.Status__c === status);
                return { status, cards, title: `${status} (${cards.length})` };
            });
        } else if (result.error) {
            this.toast('Could not load', result.error.body?.message, 'error');
        }
    }

    dragStart(event) {
        this.dragId = event.currentTarget.dataset.id;
        event.dataTransfer.setData('text/plain', this.dragId);
    }
    dragOver(event) {
        event.preventDefault();
    }
    drop(event) {
        event.preventDefault();
        this.move(this.dragId, event.currentTarget.dataset.status);
    }
    change(event) {
        this.move(event.target.dataset.id, event.detail.value);
    }

    async move(id, status) {
        if (!id) return;
        try {
            await updateRecord({ fields: { Id: id, Status__c: status } });
            await refreshApex(this.result);
            this.toast('Updated', `Status changed to ${status}`, 'success');
        } catch (error) {
            this.toast('Not updated', error.body?.message, 'error');
        }
    }
    toast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }
}
