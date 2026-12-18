/**
 * @NApiVersion 2.1
 * @NScriptType Suitelet
 */
define(['N/ui/serverWidget', 'N/log'], (serverWidget, log) => {

	const ARR_SAMPLE_LINES = [
		{ stPo: 'PO-1001', stItem: 'Widget A', intOrdered: 100, intReceived: 100, intBilled: 100, flPoRate: 2.50, flBillRate: 2.50 },
		{ stPo: 'PO-1002', stItem: 'Widget B', intOrdered: 50, intReceived: 45, intBilled: 50, flPoRate: 4.00, flBillRate: 4.00 },
		{ stPo: 'PO-1003', stItem: 'Widget C', intOrdered: 20, intReceived: 20, intBilled: 20, flPoRate: 10.00, flBillRate: 10.75 },
		{ stPo: 'PO-1004', stItem: 'Widget D', intOrdered: 75, intReceived: 0, intBilled: 0, flPoRate: 1.20, flBillRate: 0 }
	];

	const getMatchStatus = (objLine) => {
		if (objLine.intBilled === 0) {
			return 'Awaiting Bill';
		}
		if (objLine.intBilled !== objLine.intReceived) {
			return 'Quantity Mismatch';
		}
		if (objLine.flBillRate !== objLine.flPoRate) {
			return 'Price Mismatch';
		}
		return 'Matched';
	};

	const buildSublist = (objForm) => {
		const objSublist = objForm.addSublist({ id: 'custpage_match_lines', type: serverWidget.SublistType.LIST, label: '3-Way Match' });
		objSublist.addField({ id: 'custpage_po', type: serverWidget.FieldType.TEXT, label: 'Purchase Order' });
		objSublist.addField({ id: 'custpage_item', type: serverWidget.FieldType.TEXT, label: 'Item' });
		objSublist.addField({ id: 'custpage_ordered', type: serverWidget.FieldType.INTEGER, label: 'Ordered' });
		objSublist.addField({ id: 'custpage_received', type: serverWidget.FieldType.INTEGER, label: 'Received' });
		objSublist.addField({ id: 'custpage_billed', type: serverWidget.FieldType.INTEGER, label: 'Billed' });
		objSublist.addField({ id: 'custpage_po_rate', type: serverWidget.FieldType.CURRENCY, label: 'PO Rate' });
		objSublist.addField({ id: 'custpage_bill_rate', type: serverWidget.FieldType.CURRENCY, label: 'Bill Rate' });
		objSublist.addField({ id: 'custpage_status', type: serverWidget.FieldType.TEXT, label: 'Match Status' });
		return objSublist;
	};

	const fillSublist = (objSublist) => {
		ARR_SAMPLE_LINES.forEach((objLine, intIndex) => {
			objSublist.setSublistValue({ id: 'custpage_po', line: intIndex, value: objLine.stPo });
			objSublist.setSublistValue({ id: 'custpage_item', line: intIndex, value: objLine.stItem });
			objSublist.setSublistValue({ id: 'custpage_ordered', line: intIndex, value: String(objLine.intOrdered) });
			objSublist.setSublistValue({ id: 'custpage_received', line: intIndex, value: String(objLine.intReceived) });
			objSublist.setSublistValue({ id: 'custpage_billed', line: intIndex, value: String(objLine.intBilled) });
			objSublist.setSublistValue({ id: 'custpage_po_rate', line: intIndex, value: String(objLine.flPoRate) });
			objSublist.setSublistValue({ id: 'custpage_bill_rate', line: intIndex, value: String(objLine.flBillRate) });
			objSublist.setSublistValue({ id: 'custpage_status', line: intIndex, value: getMatchStatus(objLine) });
		});
	};

	const onRequest = (context) => {
		try {
			const objForm = serverWidget.createForm({ title: 'Vendor Bill Control Center (Sample)' });
			fillSublist(buildSublist(objForm));
			log.audit({ title: '3-way match sample', details: `Lines shown: ${ARR_SAMPLE_LINES.length}` });
			context.response.writePage(objForm);
		} catch (error) {
			log.error({ title: '3-way match sample failed', details: error.message });
			context.response.write('Something went wrong while loading the 3-way match sample.');
		}
	};

	return { onRequest };
});
