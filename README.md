<!DOCTYPE html>
<html lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
  <title>DHRUVA HOSPITAL MANAGEMENT SYSTEM</title>
  <style>
    :root {
      --tally-blue: #174a7e;
      --tally-dark: #10365d;
      --tally-yellow: #f4c542;
      --marg-green: #16845b;
      --danger: #c43d46;
      --warning: #bd741b;
      --bg: #e8f0fb;
      --border: #cbd5e1;
      --focus-yellow: #fff8d9;
      --ipd-bg: #fffdf5;
      --ipd-border: #d97706;
    }

    * { box-sizing: border-box; font-family: 'Segoe UI', Tahoma, Arial, sans-serif; }
    body { margin: 0; padding: 8px; background: var(--bg); color: #172b4d; font-size: 13px; }

    .erp-container {
      display: grid;
      grid-template-columns: 215px minmax(0, 1fr);
      grid-template-rows: auto minmax(0, 1fr);
      max-width: 1700px;
      margin: 0 auto;
      min-height: calc(100vh - 16px);
      border-radius: 12px;
      overflow: hidden;
      background: #f3f7fd;
      box-shadow: 0 8px 28px rgba(29, 65, 112, .13);
      align-items: stretch;
    }

    .top-header {
      grid-column: 1 / -1;
      grid-row: 1;
      min-height: 62px;
      padding: 8px 18px;
      background: #fff;
      color: #102f66;
      border-bottom: 1px solid #dce7f5;
      box-shadow: 0 2px 9px rgba(34, 75, 130, .08);
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: bold;
      position: relative;
      z-index: 5;
    }
    .brand-logo-wrap { display: flex; align-items: center; gap: 10px; }
    .dhruva-logo-badge {
      display: flex; align-items: center; gap: 7px;
      background: #eaf3ff; border: 1px solid #b9d4f7;
      padding: 4px 10px 4px 5px; border-radius: 10px;
    }
    .dhruva-wordmark { font-size: 17px; font-weight: 800; letter-spacing: 1px; color: #123c7a; }
    .header-pills { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 5px; align-items: center; }
    .header-pills span {
      background: #edf4fd; color: #234b7e; border: 1px solid #d7e5f5;
      border-radius: 5px; padding: 5px 8px; font-size: 11px;
    }

    .nav-bar {
      grid-column: 1; grid-row: 2;
      display: flex; flex-direction: column; flex-wrap: nowrap; align-items: stretch;
      gap: 4px; padding: 12px 9px; margin: 8px 0 8px 8px;
      background: #fff; border: 1px solid #e0e9f5; border-radius: 10px;
      box-shadow: 0 3px 12px rgba(32,70,120,.07);
      min-width: 0; max-height: calc(100vh - 82px); overflow-y: auto;
    }
    .nav-bar::before {
      content: 'HOSPITAL ERP MENU'; color: #7c96b4; font-size: 10.5px; font-weight: 800;
      padding: 2px 8px 6px; letter-spacing: .6px;
    }
    .nav-btn {
      width: 100%; min-height: 34px; flex: 0 0 auto; text-align: left;
      background: #fff; color: #233c60; border: 1px solid transparent;
      border-radius: 7px; padding: 6px 9px; font-size: 12px; font-weight: 600;
      cursor: pointer; line-height: 1.25; transition: all .12s ease;
    }
    .nav-btn:hover { background: #edf5ff; border-color: #d5e6fa; color: #1454a0; }
    .nav-btn.active { background: #dcecff; color: #1556a5; border-color: #c4dcfa; font-weight: 700; }
    .nav-btn.danger-btn { margin-top: 8px; background: #fff5f5; color: #b42332; border-color: #f3d4d7; }

    .content-area {
      grid-column: 2; grid-row: 2; min-width: 0; min-height: 0;
      padding: 14px 16px; background: #edf4fd; overflow: auto;
    }

    .dash-brand-banner {
      display: flex; justify-content: space-between; align-items: center;
      padding: 2px 2px 10px; margin-bottom: 4px; color: #102f66; flex-wrap: wrap; gap: 8px;
    }
    .dash-brand-title { font-size: 23px; font-weight: 800; color: #102f66; line-height: 1.1; }
    .dash-brand-sub { font-size: 12px; color: #4e6380; margin-top: 2px; }

    .kpi-grid { display: grid; grid-template-columns: repeat(4, minmax(150px, 1fr)); gap: 10px; margin: 6px 0 12px; }
    .kpi-card {
      min-height: 78px; padding: 11px 13px; border: 1px solid #d8e5f4;
      border-left: 4px solid #3479c9; border-radius: 9px; background: #fff;
      box-shadow: 0 4px 12px rgba(34,75,130,.07);
    }
    .kpi-card.green { border-left-color: #15966b; }
    .kpi-card.red { border-left-color: #d34b54; }
    .kpi-card.orange { border-left-color: #d79428; }
    .kpi-label { font-size: 10.5px; font-weight: bold; color: #657b96; text-transform: uppercase; }
    .kpi-val { font-size: 19px; font-weight: 800; color: #123b79; margin-top: 4px; }

    .form-grid {
      display: flex; gap: 7px; background: #f8fafc; padding: 9px 11px;
      border: 1px solid #d7e1eb; border-radius: 8px; margin-bottom: 8px;
      flex-wrap: wrap; align-items: flex-end;
      box-shadow: 0 2px 7px rgba(35,72,115,.035);
    }
    .field-group { display: flex; flex-direction: column; gap: 2px; position: relative; width: 100%; }
    .field-group label { font-size: 10px; font-weight: bold; color: #425a72; text-transform: uppercase; }

    input, select, textarea {
      min-height: 29px; padding: 4px 7px; color: #24384d;
      border: 1px solid #c4d0dc; border-radius: 4px; font-size: 12.5px;
      background: #ffffff; outline: none; width: 100%;
    }
    input:focus, select:focus, textarea:focus {
      background-color: var(--focus-yellow) !important;
      border-color: #c58a18 !important;
      box-shadow: 0 0 0 2px rgba(197,138,24,.18);
      color: #000 !important;
      font-weight: 600;
    }

    .dropdown-with-actions { display: flex; gap: 3px; align-items: center; width: 100%; }
    .btn-sub-act {
      padding: 4px 6px; border: 1px solid #c4d2df; border-radius: 4px;
      font-size: 10px; font-weight: bold; cursor: pointer;
      background: #edf3f9; color: #234866; white-space: nowrap;
    }
    .btn-sub-act:hover { background: var(--tally-blue); color: #fff; }

    .search-popup {
      position: absolute; top: 100%; left: 0; width: 100%; min-width: 720px;
      background: #fff; border: 2px solid #3979b4; border-radius: 5px;
      box-shadow: 0 8px 22px rgba(20,45,70,.22); z-index: 1500;
      max-height: 240px; overflow-y: auto; display: none;
    }
    .search-table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
    .search-table th { background: #244f78; color: #fff; padding: 6px 8px; text-align: left; }
    .search-table td { padding: 5px 8px; border-bottom: 1px solid #e2e8f0; cursor: pointer; }
    .search-table tr.selected { background: #bbf7d0 !important; font-weight: bold; color: #14532d; }

    .marg-speed-bar {
      background: #f0f6fc; border: 1px solid #d3e1ef; padding: 7px 8px; border-radius: 6px;
      display: grid;
      grid-template-columns: minmax(220px, 2.2fr) 125px 65px 85px 60px 90px 65px;
      gap: 6px; align-items: flex-end; margin-bottom: 8px; position: relative;
    }

    .table-box {
      border: 1px solid #d3deea; background: #fff; border-radius: 8px;
      overflow-x: auto; min-height: 120px; max-height: 270px;
    }
    table { width: 100%; border-collapse: collapse; text-align: left; font-size: 12px; }
    th { background: #244f78; color: #fff; padding: 6px 8px; font-size: 11px; white-space: nowrap; }
    td { padding: 5px 8px; border-bottom: 1px solid #e6edf4; }
    tbody tr:nth-child(even) { background: #f8fafc; }
    tbody tr:hover { background: #edf5fc; }
    .num { text-align: right; }

    .btn-grid-action { padding: 2px 6px; border: none; border-radius: 3px; cursor: pointer; font-size: 10.5px; font-weight: bold; }
    .btn-grid-edit { background: var(--warning); color: #fff; margin-right: 3px; }
    .btn-grid-del { background: var(--danger); color: #fff; }

    .marg-footer { display: grid; grid-template-columns: 1.65fr 1.35fr; gap: 10px; margin-top: 8px; }
    .hints-box { background: #f0f8f4; border-left: 3px solid var(--marg-green); padding: 8px 10px; font-size: 11.5px; line-height: 1.45; border-radius: 4px; }
    .totals-box { background: #f8fafc; border: 1px solid #d7e1eb; padding: 8px 10px; border-radius: 8px; }
    .total-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; }
    .total-row input { width: 120px; padding: 3px 6px; text-align: right; font-weight: bold; }
    .grand-total { border-top: 1px solid #9db4ca; padding-top: 5px; font-size: 14px; color: var(--tally-blue); font-weight: bold; }

    .action-btn { padding: 6px 12px; font-weight: bold; border: none; cursor: pointer; border-radius: 5px; outline: none; font-size: 11.5px; }
    .action-btn:focus { background-color: var(--tally-yellow) !important; color: #000 !important; border: 1px dashed #b45309; }
    .btn-green { background: var(--marg-green); color: #fff; }
    .btn-blue { background: #1d4ed8; color: #fff; }
    .btn-secondary { background: #64748b; color: #fff; }
    .btn-danger { background: var(--danger); color: #fff; }
    .btn-orange { background: var(--warning); color: #fff; }

    /* IPD Mode Accent */
    #screenBilling.ipd-mode { background: var(--ipd-bg); padding: 10px; border: 1px solid #fde68a; border-radius: 9px; }
    #screenBilling.ipd-mode #billHeading { color: #92400e !important; }
    #screenBilling.ipd-mode .form-grid { background: #fefce8; border-color: #f59e0b; border-left: 4px solid #b45309; }
    #screenBilling.ipd-mode .marg-speed-bar { background: #fef3c7; border-color: #f59e0b; }
    #screenBilling.ipd-mode table th { background: #78350f !important; color: #fef08a !important; }
    #screenBilling.ipd-mode #btnAddRow, #screenBilling.ipd-mode #btnSaveBill { background: #b45309 !important; }

    .patient-db-details {
      display: grid; grid-template-columns: 1.25fr 0.9fr 0.95fr 1.5fr 0.9fr;
      gap: 8px; margin: 4px 0 8px; padding: 7px 10px;
      background: #f8fbff; border: 1px solid #cbdcf2; border-left: 3px solid #2563eb; border-radius: 7px;
    }
    .patient-db-details div { display: flex; flex-direction: column; gap: 2px; }
    .patient-db-details small { font-size: 9px; color: #64748b; font-weight: 700; }
    .patient-db-details strong { font-size: 11.5px; color: #17345f; }

    /* Bed Grid Cards */
    .ward-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(195px, 1fr)); gap: 10px; margin-top: 10px; }
    .bed-card {
      background: #fff; border: 1.5px solid #cbd5e1; border-radius: 8px; padding: 10px;
      box-shadow: 0 2px 6px rgba(0,0,0,.05); cursor: pointer; transition: transform .1s;
    }
    .bed-card:hover { transform: translateY(-2px); }
    .bed-card.vacant { border-left: 5px solid #16845b; background: #f0fdf4; }
    .bed-card.occupied { border-left: 5px solid #c43d46; background: #fef2f2; }
    .bed-badge { display: inline-block; padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: bold; }
    .bed-badge.vacant { background: #dcfce7; color: #15803d; }
    .bed-badge.occupied { background: #fee2e2; color: #b91c1c; }

    /* Report Filter Tabs */
    .rep-tab-bar { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
    .rep-tab {
      background: #fff; border: 1px solid #cbd5e1; padding: 6px 11px; border-radius: 6px;
      font-size: 11.5px; font-weight: 700; color: #1e3a8a; cursor: pointer;
    }
    .rep-tab.active { background: #174a7e; color: #fff; border-color: #174a7e; }

    /* Modals */
    .modal-overlay {
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      background: rgba(15, 23, 42, 0.7); display: none;
      align-items: center; justify-content: center; z-index: 3000;
    }
    .modal-card { background: #fff; border: 2px solid var(--tally-blue); border-radius: 7px; width: 660px; max-width: 95%; box-shadow: 0 8px 25px rgba(0,0,0,0.3); overflow: hidden; }
    .modal-head { background: var(--tally-blue); color: #fff; padding: 8px 12px; font-weight: bold; display: flex; justify-content: space-between; }
    .master-form-card { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 10px; padding: 12px; background: #f8fafc; max-height: 72vh; overflow-y: auto; }
    .form-section-banner { grid-column: span 2; background: #eaf2fa; color: #174a7e; font-size: 10.5px; font-weight: 700; padding: 4px 8px; border-radius: 3px; text-transform: uppercase; }

    /* Print Preview */
    .print-preview-overlay {
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      background: rgba(15, 23, 42, 0.85); display: none; flex-direction: column;
      align-items: center; z-index: 9000; overflow-y: auto; padding: 15px;
    }
    .print-toolbar {
      background: #1e293b; color: #fff; padding: 8px 16px; border-radius: 6px;
      display: flex; gap: 10px; align-items: center; margin-bottom: 12px; flex-wrap: wrap;
    }
    .print-toolbar select { width: 310px; font-weight: bold; background: #fef08a; color: #000; }
    #printSheetContainer { background: #fff; color: #000; box-shadow: 0 0 25px rgba(0,0,0,0.5); margin-bottom: 30px; }
    .pf-a4 { width: 210mm; min-height: 275mm; padding: 11mm; font-size: 12px; }
    .pf-a5 { width: 210mm; min-height: 145mm; padding: 8mm; font-size: 11px; }
    .pf-80mm { width: 80mm; padding: 4mm; font-family: 'Consolas', monospace; font-size: 11px; }
    .pf-table { width: 100%; border-collapse: collapse; margin-top: 6px; }
    .pf-table th, .pf-table td { border: 1px solid #334155; padding: 4px 6px; font-size: 11px; }
    .pf-table th { background: #f1f5f9; color: #000; }

    @media print {
      body * { visibility: hidden; }
      #printPreviewModal, #printSheetContainer, #printSheetContainer * { visibility: visible; }
      #printPreviewModal { position: absolute; left: 0; top: 0; width: 100%; background: #fff; padding: 0; }
      .print-toolbar { display: none !important; }
    }
    @media (max-width: 900px) {
      .kpi-grid { grid-template-columns: repeat(2, 1fr); }
      .marg-speed-bar { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 780px) {
      .erp-container { display: flex; flex-direction: column; }
      .nav-bar { flex-direction: row; flex-wrap: wrap; max-height: none; margin: 6px; }
      .nav-btn { width: auto; flex: 1 1 130px; }
    }
  </style>
</head>
<body>

<div class="erp-container">
  <!-- TOP HEADER -->
  <div class="top-header">
    <div class="brand-logo-wrap">
      <div class="dhruva-logo-badge" title="DHRUVA HMS">
        <svg width="28" height="28" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="60" r="56" fill="#0b1528" stroke="#d4af37" stroke-width="5"/>
          <path d="M52 26 H68 V52 H94 V68 H68 V94 H52 V68 H26 V52 H52 Z" fill="#38bdf8"/>
          <circle cx="60" cy="60" r="10" fill="#facc15"/>
        </svg>
        <span class="dhruva-wordmark">DHRUVA HMS</span>
      </div>
      <span style="color:#55708f; font-size:12px;">Complete Hospital, OPD, IPD, Gate Pass &amp; Accounts ERP</span>
    </div>
    <div class="header-pills">
      <span id="cloudSyncBadge" style="background:#dcfce7; color:#15803d; border-color:#86efac;">☁️ GOOGLE SHEET READY</span>
      <span id="hdrFyBadge">FY 2026-27</span>
      <span>OPD • IPD • GATE PASS • MIS REPORTS</span>
    </div>
  </div>

  <!-- SIDEBAR NAVIGATION -->
  <div class="nav-bar">
    <button class="nav-btn active" onclick="showScreen('dash')">📊 <span>D</span>ashboard</button>
    <button class="nav-btn" onclick="openBilling('OPD')">🩺 <span>F8</span> : OPD Slip / Bill</button>
    <button class="nav-btn" onclick="openBilling('IPD')">🏥 <span>F9</span> : IPD Admission &amp; Bill</button>
    <button class="nav-btn" onclick="openGatePassQuick()">🪪 <span>G</span>ate Pass (Discharge)</button>
    <button class="nav-btn" onclick="openPatientModal(false, '')">🧑‍⚕️ <span>F2</span> : Patient Register</button>
    <button class="nav-btn" onclick="openBedScreen()">🛏️ <span>B</span>ed &amp; Ward Status</button>
    <button class="nav-btn" onclick="openServiceRegisterScreen()">🔬 <span>F4</span> : Service / Lab Ledger</button>
    <button class="nav-btn" onclick="showScreen('ledger')">📖 Patient / Party Ledger</button>
    <button class="nav-btn" onclick="openVoucher('Receipt')">📒 <span>F5/F6</span> : Voucher Entry</button>
    <button class="nav-btn" onclick="openReports('daily')">📑 All Demand Reports</button>
    <button class="nav-btn" onclick="openReports('tb')">⚖️ Trial Balance</button>
    <button class="nav-btn" onclick="openReports('pl')">📈 Hospital P&amp;L A/c</button>
    <button class="nav-btn" onclick="openHospitalSettingsModal()">🏥 Hospital Profile</button>
    <button class="nav-btn" style="background:#dbeafe; border-color:#2563eb;" onclick="manualSyncFromSheet()">☁️ Sync Google Sheet</button>
    <button class="nav-btn danger-btn" onclick="openResetModal()">⚠️ Reset Data</button>
  </div>

  <div class="content-area">
    <!-- SCREEN 1: DASHBOARD -->
    <div id="screenDash">
      <div class="dash-brand-banner">
        <div>
          <div class="dash-brand-title" id="dashHospitalTitle">DHRUVA MULTISPECIALTY HOSPITAL</div>
          <div class="dash-brand-sub" id="dashHospitalSub">OPD Consultation • IPD Ward &amp; ICU • Pathology Lab • Gate Pass &amp; Billing</div>
        </div>
        <div style="text-align:right; font-size:11.5px; color:#536984;">
          <div style="color:#1761b2; font-weight:bold;">ACTIVE FINANCIAL YEAR: 2026 - 2027</div>
          <div>[F8] OPD | [F9] IPD | [G] Gate Pass | [F2] Patient | [Enter] Next | [Esc] Back</div>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card green"><div class="kpi-label">OPD Collection</div><div class="kpi-val" id="kpiOpd">₹0.00</div></div>
        <div class="kpi-card orange"><div class="kpi-label">IPD &amp; Surgery Billing</div><div class="kpi-val" id="kpiIpd">₹0.00</div></div>
        <div class="kpi-card"><div class="kpi-label">Cash &amp; Bank Balance</div><div class="kpi-val" id="kpiLiquid">₹0.00</div></div>
        <div class="kpi-card red"><div class="kpi-label">Pending Patient / TPA Dues</div><div class="kpi-val" id="kpiReceivables">₹0.00</div></div>
        <div class="kpi-card"><div class="kpi-label">Total Registered Patients</div><div class="kpi-val" id="kpiPatientsCount">0</div></div>
        <div class="kpi-card orange"><div class="kpi-label">Admitted IPD Patients</div><div class="kpi-val" id="kpiAdmitted">0</div></div>
        <div class="kpi-card green"><div class="kpi-label">Vacant / Total Beds</div><div class="kpi-val" id="kpiBeds">0 / 0</div></div>
        <div class="kpi-card"><div class="kpi-label">Gate Passes Issued</div><div class="kpi-val" id="kpiGatePasses">0</div></div>
      </div>

      <div class="table-box" style="max-height: 320px;">
        <div style="background:#183d78; color:#fff; padding:8px 12px; font-weight:bold; display:flex; justify-content:space-between; align-items:center;">
          <span>🕒 Recent OPD / IPD Registrations, Bills &amp; Gate Passes</span>
          <span style="font-size:11px; color:#facc15;">Row par click karein: Slip / Bill / Gate Pass Print ke liye</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Bill / Reg No</th>
              <th>Date</th>
              <th>Type</th>
              <th>UHID &amp; Patient Name</th>
              <th>Consultant Doctor</th>
              <th>Ward / Bed</th>
              <th class="num">Net Amount (₹)</th>
              <th class="num">Due Bal (₹)</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody id="dashRecentBody"></tbody>
        </table>
      </div>
    </div>

    <!-- SCREEN 2: OPD / IPD BILLING & REGISTRATION -->
    <div id="screenBilling" style="display: none;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:7px; flex-wrap:wrap; gap:6px;">
        <span id="billHeading" style="font-size:15px; font-weight:bold; color:var(--tally-blue);">🩺 OPD REGISTRATION &amp; BILLING (F8)</span>
        <div style="display:flex; gap:6px; align-items:center;">
          <button type="button" class="action-btn btn-blue" id="btnPrintGatePassTop" style="display:none;" onclick="openGatePassForCurrent()">🪪 Print Gate Pass</button>
          <button type="button" class="action-btn btn-orange" onclick="promptBillModify()">✏️ Modify Bill / Discharge</button>
          <span style="font-size:11px; color:#475569; font-weight:bold;">[Enter] Next | [Esc] Back | [F2] New | [F3] Edit</span>
        </div>
      </div>

      <!-- Patient & Visit Header -->
      <div class="form-grid">
        <div class="field-group" style="width:112px;">
          <label id="lblAdmDate">Visit Date</label>
          <input type="date" id="docDate" class="step-nav" data-step="1" onchange="updateBillSequence()">
        </div>

        <div class="field-group" id="grpDisDate" style="width:112px; display:none;">
          <label>Discharge Date</label>
          <input type="date" id="docDisDate" class="step-nav" data-step="1.5">
        </div>

        <div class="field-group" style="width:130px;">
          <label id="lblBillNo">OPD Bill No *</label>
          <input type="text" id="displayInvNo" class="step-nav" data-step="2" style="font-weight:bold; color:var(--tally-blue);">
        </div>

        <div class="field-group" style="flex:1; min-width:220px;">
          <label>Patient Name / UHID (Type % or F2 New / F3 Edit) *</label>
          <input type="text" id="partyName" class="step-nav" data-step="3" placeholder="Type patient name or UHID..." autocomplete="off">
          <div id="partySearchPopup" class="search-popup">
            <table class="search-table">
              <thead><tr><th>UHID</th><th>Patient Name</th><th>Age/Sex</th><th>Mobile</th><th>Balance</th></tr></thead>
              <tbody id="partySearchTableBody"></tbody>
            </table>
          </div>
        </div>

        <div class="field-group" style="width:105px;">
          <label>Mobile No</label>
          <input type="text" id="partyMobile" maxlength="10" class="step-nav" data-step="4" placeholder="10-digit">
        </div>

        <div class="field-group" style="width:180px;">
          <label>Consultant Doctor (F2/F3)</label>
          <div class="dropdown-with-actions">
            <select id="docDoctor" class="step-nav" data-step="5" style="flex:1;"></select>
            <button type="button" class="btn-sub-act" onclick="openSubMaster('doctor', false)">+F2</button>
            <button type="button" class="btn-sub-act" onclick="openSubMaster('doctor', true)">✎F3</button>
          </div>
        </div>

        <div class="field-group" id="grpBedSelect" style="width:165px; display:none;">
          <label>Assign Ward &amp; Bed</label>
          <select id="docBed" class="step-nav" data-step="5.5"></select>
        </div>

        <div class="field-group" id="grpIpdStatus" style="width:125px; display:none;">
          <label>IPD Status</label>
          <select id="docIpdStatus" class="step-nav" data-step="5.8">
            <option value="Admitted">Admitted</option>
            <option value="Discharged">Discharged (Gate Pass)</option>
          </select>
        </div>

        <div class="field-group" style="width:120px;">
          <label>Payment Mode</label>
          <select id="docPayMode" class="step-nav" data-step="6">
            <option value="Cash">Cash</option>
            <option value="UPI / Card">UPI / Card</option>
            <option value="TPA / Insurance">TPA / Insurance</option>
            <option value="Credit">Credit / Due</option>
          </select>
        </div>
      </div>

      <!-- Patient Profile Strip -->
      <div id="patientDatabaseDetails" class="patient-db-details" style="display:none;">
        <div><small>UHID &amp; PATIENT NAME</small><strong id="ptDbName">-</strong></div>
        <div><small>AGE / GENDER / BLOOD</small><strong id="ptDbAgeSex">-</strong></div>
        <div><small>MOBILE</small><strong id="ptDbMobile">-</strong></div>
        <div><small>ADDRESS / GUARDIAN</small><strong id="ptDbAddress">-</strong></div>
        <div><small>PENDING DUES</small><strong id="ptDbDue" style="color:var(--danger);">₹0.00</strong></div>
      </div>

      <!-- Speed Service / Charge Entry Bar -->
      <div class="marg-speed-bar">
        <div class="field-group" style="position:relative;">
          <label>Hospital Service / Test / Room Charge (% Search | F2 New | F3 Edit)</label>
          <input type="text" id="entryItem" class="step-nav" data-step="7" placeholder="e.g. %OPD, %CBC, %X-Ray, %Bed, %Surgery..." autocomplete="off">
          <div id="searchPopup" class="search-popup">
            <table class="search-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Service / Investigation Name</th>
                  <th>Department</th>
                  <th>Doctor Share</th>
                  <th class="num">Standard Rate (₹)</th>
                </tr>
              </thead>
              <tbody id="searchTableBody"></tbody>
            </table>
          </div>
        </div>
        <div class="field-group"><label>Department</label><input type="text" id="entryDept" readonly style="background:#f1f5f9;"></div>
        <div class="field-group"><label>Qty/Days</label><input type="number" id="entryQty" min="1" value="1" class="num step-nav" data-step="8"></div>
        <div class="field-group"><label>Charge Rate (₹)</label><input type="number" id="entryRate" step="0.01" value="0.00" class="num step-nav" data-step="9"></div>
        <div class="field-group"><label>Disc %</label><input type="number" id="entryDisc" step="0.01" value="0.00" class="num step-nav" data-step="10"></div>
        <div class="field-group"><label>Net Amount</label><input type="text" id="entryAmount" readonly class="num" style="background:#f1f5f9; font-weight:bold;"></div>
        <div><button type="button" class="action-btn btn-green step-nav" data-step="10.5" id="btnAddRow" style="width:100%;" onclick="addServiceToGrid()">Add</button></div>
      </div>

      <!-- Services Grid -->
      <div class="table-box">
        <table>
          <thead>
            <tr>
              <th style="width:30px;">#</th>
              <th>Service / Investigation / Bed Description</th>
              <th style="width:140px;">Department</th>
              <th style="width:70px;" class="num">Qty/Days</th>
              <th style="width:85px;" class="num">Rate (₹)</th>
              <th style="width:65px;" class="num">Disc %</th>
              <th style="width:95px;" class="num">Net Amount</th>
              <th style="width:85px; text-align:center;">Action</th>
            </tr>
          </thead>
          <tbody id="billGridBody"></tbody>
        </table>
      </div>

      <!-- Clinical Notes & Totals -->
      <div class="marg-footer">
        <div class="hints-box">
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:5px;">
            <div>
              <label style="font-size:10px; font-weight:bold; color:#0f3e6d;">CHIEF COMPLAINT / DIAGNOSIS:</label>
              <input type="text" id="docDiagnosis" placeholder="e.g. Acute Febrile Illness / Post-Op Recovery">
            </div>
            <div>
              <label style="font-size:10px; font-weight:bold; color:#0f3e6d;">VITALS (BP / TEMP / PULSE / SPO2):</label>
              <input type="text" id="docVitals" placeholder="e.g. BP 120/80 | Temp 98.6F | SpO2 99%">
            </div>
          </div>
          <div style="margin-bottom:5px;">
            <label style="font-size:10px; font-weight:bold; color:#0f3e6d;">DISCHARGE ADVICE / TREATMENT NOTES:</label>
            <input type="text" id="docAdvice" placeholder="e.g. Tab Paracetamol 650mg SOS, Follow up after 5 days">
          </div>
          <strong>Hotkeys:</strong> <b>Enter</b> = Next | <b>Esc</b> = Back | <b>F2</b> = Create Patient/Service | <b>F3</b> = Edit | <b>End</b> = Discount
        </div>
        <div class="totals-box">
          <div class="total-row"><label>Gross Charges:</label><input type="text" id="subTaxable" readonly></div>
          <div class="total-row"><label>Concession / Discount (-):</label><input type="number" id="billDiscount" value="0.00" step="0.01" class="step-nav" data-step="11" oninput="calcBillTotals()"></div>
          <div class="total-row"><label>Advance / Deposit Paid (-):</label><input type="number" id="advancePaid" value="0.00" step="0.01" class="step-nav" data-step="12" oninput="calcBillTotals()"></div>
          <div class="total-row grand-total"><label>Net Payable / Balance:</label><input type="text" id="grandTotal" readonly></div>
        </div>
      </div>

      <!-- Print Format & Save Buttons -->
      <div style="display:flex; justify-content:flex-end; align-items:center; gap:7px; margin-top:8px; flex-wrap:wrap;">
        <select id="salePrintFormatSelect" style="width:285px; font-weight:bold; border:1.5px solid var(--tally-blue); background:#fef9c3;">
          <option value="1">1. OPD Prescription + Receipt (A4)</option>
          <option value="2">2. IPD Detailed Hospital Bill (A4)</option>
          <option value="3">3. IPD Admission &amp; Consent Form (A4)</option>
          <option value="4">4. IPD Discharge Summary + Bill (A4)</option>
          <option value="5">5. Hospital Gate Pass (Discharge Slip)</option>
          <option value="6">6. Half-Page Compact Receipt (A5)</option>
          <option value="7">7. Thermal Counter Slip (80mm)</option>
        </select>
        <button type="button" class="action-btn btn-orange" onclick="openPrintPreview(false)">🖨️ Print / Preview</button>
        <button type="button" class="action-btn btn-secondary" onclick="resetBillingForm()">Reset</button>
        <button type="button" class="action-btn btn-green step-nav" data-step="13" id="btnSaveBill" onclick="saveHospitalBill()">Save &amp; Post to Sheet</button>
      </div>
    </div>

    <!-- SCREEN 3: BED & WARD MANAGEMENT -->
    <div id="screenBeds" style="display:none;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <h3 style="margin:0; color:var(--tally-blue);">🛏️ Hospital Wards &amp; Bed Occupancy Status</h3>
        <div style="display:flex; gap:6px;">
          <button class="action-btn btn-green" onclick="addNewBedPrompt()">+ Add New Bed</button>
          <button class="action-btn btn-orange" onclick="openBilling('IPD')">🏥 New IPD Admission (F9)</button>
        </div>
      </div>
      <div id="wardGridContainer" class="ward-grid"></div>
    </div>

    <!-- SCREEN 4: SERVICE / LAB LEDGER (F4) -->
    <div id="screenServiceRegister" style="display:none;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <h3 style="margin:0; color:var(--tally-blue);">🔬 Service / Lab Investigation Register (F4)</h3>
        <button class="action-btn btn-green" onclick="openServiceModal(false, '')">+ Add New Service (F2)</button>
      </div>
      <div class="form-grid">
        <div class="field-group" style="flex:1;">
          <label>Select Hospital Service / Investigation</label>
          <select id="selRegService" onchange="renderServiceRegister()"></select>
        </div>
        <div class="field-group" style="width:140px;">
          <label>From Date</label>
          <input type="date" id="regFromDate" onchange="renderServiceRegister()">
        </div>
        <div class="field-group" style="width:140px;">
          <label>To Date</label>
          <input type="date" id="regToDate" onchange="renderServiceRegister()">
        </div>
      </div>
      <div class="table-box">
        <table>
          <thead>
            <tr>
              <th>Bill No</th>
              <th>Date</th>
              <th>Patient Name</th>
              <th>Doctor</th>
              <th class="num">Qty/Days</th>
              <th class="num">Amount (₹)</th>
            </tr>
          </thead>
          <tbody id="serviceRegBody"></tbody>
        </table>
      </div>
    </div>

    <!-- SCREEN 5: PATIENT / PARTY LEDGER STATEMENT -->
    <div id="screenLedger" style="display: none;">
      <div class="form-grid">
        <div class="field-group" style="flex:1;">
          <label>Select Patient / Ledger Account</label>
          <select id="selLedgerParty" onchange="renderPartyLedger()"></select>
        </div>
        <div class="field-group" style="width:140px;">
          <label>From Date</label>
          <input type="date" id="ledgerFromDate" onchange="renderPartyLedger()">
        </div>
        <div class="field-group" style="width:140px;">
          <label>To Date</label>
          <input type="date" id="ledgerToDate" onchange="renderPartyLedger()">
        </div>
        <div style="width:100px;">
          <button class="action-btn btn-secondary" style="width:100%;" onclick="window.print()">🖨️ Print</button>
        </div>
      </div>
      <div class="table-box">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Voucher Type</th>
              <th>Bill / Particulars</th>
              <th class="num">Debit (Charges)</th>
              <th class="num">Credit (Paid)</th>
              <th class="num">Closing Balance</th>
            </tr>
          </thead>
          <tbody id="ledgerTableBody"></tbody>
        </table>
      </div>
    </div>

    <!-- SCREEN 6: ACCOUNTING VOUCHERS -->
    <div id="screenVoucher" style="display:none;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <h3 style="margin:0; color:var(--tally-blue);" id="vchTitle">Accounting Voucher Entry</h3>
        <select id="accVchType" style="width:200px; font-weight:bold;" onchange="changeVoucherType(this.value)">
          <option value="Receipt">Receipt (F6 - Patient Due)</option>
          <option value="Payment">Payment (F5 - Expense/Doctor)</option>
          <option value="Contra">Contra (Cash/Bank)</option>
        </select>
      </div>
      <div class="form-grid">
        <div class="field-group" style="width:140px;"><label>Date</label><input type="date" id="accVchDate" class="vch-nav"></div>
        <div class="field-group" style="flex:1;"><label>Debit (Dr) Account</label><select id="accDrLedger" class="vch-nav"></select></div>
        <div class="field-group" style="flex:1;"><label>Credit (Cr) Account</label><select id="accCrLedger" class="vch-nav"></select></div>
        <div class="field-group" style="width:140px;"><label>Amount (₹)</label><input type="number" id="accAmount" step="0.01" value="0.00" class="num vch-nav"></div>
        <div class="field-group" style="width:100%;"><label>Narration / Remarks</label><input type="text" id="accNarration" class="vch-nav" placeholder="e.g. IPD Final Settlement / Doctor Consultation Payout"></div>
      </div>
      <div style="display:flex; justify-content:flex-end;">
        <button class="action-btn btn-green vch-nav" onclick="saveTallyVoucher()">Post Voucher</button>
      </div>
    </div>

    <!-- SCREEN 7: ALL DEMAND HOSPITAL & FINANCIAL REPORTS -->
    <div id="screenReports" style="display:none;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; flex-wrap:wrap; gap:6px;">
        <h3 id="repTitle" style="margin:0; color:var(--tally-blue);">Hospital MIS &amp; Demand Reports</h3>
        <div style="display:flex; gap:6px; align-items:center;">
          <input type="date" id="repFromDate" style="width:130px;" onchange="renderActiveReport()">
          <span>to</span>
          <input type="date" id="repToDate" style="width:130px;" onchange="renderActiveReport()">
          <button class="action-btn btn-secondary" onclick="window.print()">🖨️ Print Report</button>
        </div>
      </div>

      <div class="rep-tab-bar" id="repTabBar">
        <button class="rep-tab active" data-rep="daily" onclick="openReports('daily')">1. Daily OPD/IPD Collection</button>
        <button class="rep-tab" data-rep="dept" onclick="openReports('dept')">2. Department Revenue</button>
        <button class="rep-tab" data-rep="doctor" onclick="openReports('doctor')">3. Doctor Payout Report</button>
        <button class="rep-tab" data-rep="dues" onclick="openReports('dues')">4. Patient Pending Dues</button>
        <button class="rep-tab" data-rep="census" onclick="openReports('census')">5. IPD Bed &amp; Census</button>
        <button class="rep-tab" data-rep="tb" onclick="openReports('tb')">6. Trial Balance</button>
        <button class="rep-tab" data-rep="pl" onclick="openReports('pl')">7. Hospital P&amp;L A/c</button>
      </div>

      <div class="table-box" id="repContainer" style="max-height:none;"></div>
    </div>
  </div>
</div>

<!-- MODAL 1: PATIENT MASTER (F2 / F3) -->
<div id="patientMasterModal" class="modal-overlay">
  <div class="modal-card">
    <div class="modal-head" id="ptModalHead">
      <span id="ptModalTitle">Register New Patient (F2)</span>
      <span style="cursor:pointer;" onclick="closePatientModal()">×</span>
    </div>
    <input type="hidden" id="pm_origUhid">
    <div class="master-form-card">
      <div class="form-section-banner">Patient Demographic Details</div>
      <div class="field-group">
        <label>UHID (Auto Generated)</label>
        <input type="text" id="pm_uhid" readonly style="background:#f1f5f9; font-weight:bold;">
      </div>
      <div class="field-group">
        <label>Patient Full Name *</label>
        <input type="text" id="pm_name" class="pm-nav" placeholder="e.g. Ramesh Kumar">
      </div>
      <div class="field-group">
        <label>Age (Years) *</label>
        <input type="number" id="pm_age" class="pm-nav" placeholder="e.g. 34">
      </div>
      <div class="field-group">
        <label>Gender *</label>
        <select id="pm_gender" class="pm-nav">
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>
      <div class="field-group">
        <label>Mobile Number *</label>
        <input type="text" id="pm_contact" class="pm-nav" maxlength="10" placeholder="10-digit mobile">
      </div>
      <div class="field-group">
        <label>Blood Group</label>
        <select id="pm_blood" class="pm-nav">
          <option value="Unknown">Unknown</option>
          <option value="A+">A+</option><option value="A-">A-</option>
          <option value="B+">B+</option><option value="B-">B-</option>
          <option value="O+">O+</option><option value="O-">O-</option>
          <option value="AB+">AB+</option><option value="AB-">AB-</option>
        </select>
      </div>
      <div class="form-section-banner">Guardian &amp; Address</div>
      <div class="field-group">
        <label>Father / Husband / Guardian Name</label>
        <input type="text" id="pm_guardian" class="pm-nav" placeholder="S/o or W/o">
      </div>
      <div class="field-group">
        <label>Address / City</label>
        <input type="text" id="pm_address" class="pm-nav" placeholder="Colony / Village / City">
      </div>
    </div>
    <div style="display:flex; justify-content:flex-end; gap:6px; padding:8px 12px; background:#f1f5f9; border-top:1px solid var(--border);">
      <button class="action-btn btn-secondary" onclick="closePatientModal()">Cancel (Esc)</button>
      <button class="action-btn btn-green pm-nav" id="btnSavePatient" onclick="savePatientRecord()">Save Patient (Enter)</button>
    </div>
  </div>
</div>

<!-- MODAL 2: SERVICE / INVESTIGATION MASTER (F2 / F3) -->
<div id="serviceMasterModal" class="modal-overlay">
  <div class="modal-card" style="width:580px;">
    <div class="modal-head" id="srvModalHead">
      <span id="srvModalTitle">Create New Hospital Service / Test (F2)</span>
      <span style="cursor:pointer;" onclick="closeServiceModal()">×</span>
    </div>
    <input type="hidden" id="sm_origName">
    <div class="master-form-card">
      <div class="field-group">
        <label>Service Code</label>
        <input type="text" id="sm_code" class="sm-nav" placeholder="e.g. LAB-01">
      </div>
      <div class="field-group">
        <label>Department *</label>
        <select id="sm_dept" class="sm-nav">
          <option value="OPD Consultation">OPD Consultation</option>
          <option value="Pathology Lab">Pathology Lab</option>
          <option value="Radiology / X-Ray / USG">Radiology / X-Ray / USG</option>
          <option value="IPD Room / Bed Charges">IPD Room / Bed Charges</option>
          <option value="Surgery / OT Charges">Surgery / OT Charges</option>
          <option value="Nursing & Procedure">Nursing &amp; Procedure</option>
        </select>
      </div>
      <div class="field-group" style="grid-column: span 2;">
        <label>Service / Test / Room Name *</label>
        <input type="text" id="sm_name" class="sm-nav" placeholder="e.g. Complete Blood Count (CBC)">
      </div>
      <div class="field-group">
        <label>Standard Charge Rate (₹) *</label>
        <input type="number" id="sm_rate" class="sm-nav" step="0.01" value="0.00">
      </div>
      <div class="field-group">
        <label>Doctor Commission / Share (%)</label>
        <input type="number" id="sm_docShare" class="sm-nav" step="0.01" value="0">
      </div>
    </div>
    <div style="display:flex; justify-content:flex-end; gap:6px; padding:8px 12px; background:#f1f5f9; border-top:1px solid var(--border);">
      <button class="action-btn btn-secondary" onclick="closeServiceModal()">Cancel (Esc)</button>
      <button class="action-btn btn-green sm-nav" id="btnSaveService" onclick="saveServiceRecord()">Save Service (Enter)</button>
    </div>
  </div>
</div>

<!-- MODAL 3: DOCTOR / SUB-MASTER -->
<div id="subMasterModal" class="modal-overlay" style="z-index: 3500;">
  <div class="modal-card" style="width:420px;">
    <div class="modal-head">
      <span id="subModalTitle">Add / Edit Consultant Doctor</span>
      <span style="cursor:pointer;" onclick="closeSubMaster()">×</span>
    </div>
    <input type="hidden" id="sub_origVal">
    <div style="padding:12px; display:flex; flex-direction:column; gap:8px;">
      <div class="field-group">
        <label>Doctor Name &amp; Qualification *</label>
        <input type="text" id="sub_val" class="sub-nav" placeholder="e.g. Dr. R. K. Sharma (MD Medicine)">
      </div>
      <div class="field-group">
        <label>Specialization / Department</label>
        <input type="text" id="sub_spec" class="sub-nav" placeholder="e.g. General Physician / Surgeon">
      </div>
      <div class="field-group">
        <label>Default OPD Consultation Fee (₹)</label>
        <input type="number" id="sub_fee" class="sub-nav" value="300">
      </div>
      <div style="display:flex; justify-content:flex-end; gap:6px; margin-top:6px;">
        <button class="action-btn btn-secondary" onclick="closeSubMaster()">Cancel (Esc)</button>
        <button class="action-btn btn-green sub-nav" onclick="saveSubMasterRecord()">Save Doctor</button>
      </div>
    </div>
  </div>
</div>

<!-- MODAL 4: HOSPITAL SETTINGS -->
<div id="hospitalSettingsModal" class="modal-overlay">
  <div class="modal-card" style="width:520px;">
    <div class="modal-head">
      <span>🏥 Hospital Profile &amp; Letterhead Details</span>
      <span style="cursor:pointer;" onclick="closeHospitalSettingsModal()">×</span>
    </div>
    <div class="master-form-card">
      <div class="field-group" style="grid-column: span 2;">
        <label>Hospital / Clinic Name *</label>
        <input type="text" id="hs_name" placeholder="DHRUVA MULTISPECIALTY HOSPITAL">
      </div>
      <div class="field-group" style="grid-column: span 2;">
        <label>Full Address</label>
        <input type="text" id="hs_address" placeholder="Delhi Gate, Agra, Uttar Pradesh">
      </div>
      <div class="field-group">
        <label>Phone / Helpline</label>
        <input type="text" id="hs_mobile" placeholder="+91-9411961610">
      </div>
      <div class="field-group">
        <label>Registration / CMO Reg No.</label>
        <input type="text" id="hs_reg" placeholder="UP-AGR-2026-0091">
      </div>
    </div>
    <div style="display:flex; justify-content:flex-end; gap:6px; padding:8px 12px; background:#f1f5f9;">
      <button class="action-btn btn-secondary" onclick="closeHospitalSettingsModal()">Cancel</button>
      <button class="action-btn btn-green" onclick="saveHospitalSettings()">Save Hospital Details</button>
    </div>
  </div>
</div>

<!-- MODAL 5: RESET DATA -->
<div id="resetModal" class="modal-overlay">
  <div class="modal-card" style="border-color:var(--danger); width:430px;">
    <div class="modal-head" style="background:var(--danger);">
      <span>⚠️ Reset Hospital Database</span>
      <span style="cursor:pointer;" onclick="closeResetModal()">×</span>
    </div>
    <div style="padding:12px; display:flex; flex-direction:column; gap:8px;">
      <label><input type="radio" name="resetMode" value="transactions" checked> <strong>Clear OPD/IPD Bills &amp; Vouchers Only</strong></label>
      <label><input type="radio" name="resetMode" value="factory"> <strong style="color:var(--danger);">Full Factory Reset (Restore Default Masters)</strong></label>
      <div>
        <label style="font-size:11px; font-weight:bold;">Confirm karne ke liye <span style="color:var(--danger);">RESET</span> type karein:</label>
        <input type="text" id="confirmText" placeholder="RESET">
      </div>
      <div style="display:flex; justify-content:flex-end; gap:6px;">
        <button class="action-btn btn-secondary" onclick="closeResetModal()">Cancel</button>
        <button class="action-btn btn-danger" onclick="executePurge()">Confirm Delete</button>
      </div>
    </div>
  </div>
</div>

<!-- MODAL 6: PRINT PREVIEW -->
<div id="printPreviewModal" class="print-preview-overlay">
  <div class="print-toolbar">
    <span>🖨️ <strong>Hospital Slip / Bill / Gate Pass Format:</strong></span>
    <select id="modalFormatSwitcher" onchange="renderSelectedPrintFormat(this.value)">
      <option value="1">1. OPD Prescription + Receipt (A4)</option>
      <option value="2">2. IPD Detailed Hospital Bill (A4)</option>
      <option value="3">3. IPD Admission &amp; Consent Form (A4)</option>
      <option value="4">4. IPD Discharge Summary + Bill (A4)</option>
      <option value="5">5. Hospital Gate Pass (Discharge Slip)</option>
      <option value="6">6. Half-Page Compact Receipt (A5)</option>
      <option value="7">7. Thermal Counter Slip (80mm)</option>
    </select>
    <button type="button" class="action-btn btn-green" onclick="window.print()">🖨️ Print Now</button>
    <button type="button" class="action-btn btn-danger" onclick="closePrintPreview()">✖ Close (Esc)</button>
  </div>
  <div id="printSheetContainer"></div>
</div>

<script>
  /* ================= CORE STATE & GOOGLE SHEET CONNECTION ================= */
  let activeBillType = 'OPD';
  let activeVchType = 'Receipt';
  let activeServiceObj = null;
  let activeBillRows = [];
  let editingRowIndex = -1;
  let modifyingBillNo = null;
  let lastSavedBillSnapshot = null;
  let activeReportType = 'daily';
  let currentActiveScreen = 'dash';

  // Google Apps Script Web App URL (Live Database Sync)
  const GOOGLE_SHEET_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbzV24TSmCXbyKC8Ij0dF5fGsmsrKIBnDA8jD7m7_gxu_x15ZwqO8FPOlkWjQboDuBw9rw/exec";

  let hospitalDetailsDB = JSON.parse(localStorage.getItem('hms_hospital_details')) || {
    name: 'DHRUVA MULTISPECIALTY HOSPITAL',
    address: 'Delhi Gate, Agra, Uttar Pradesh',
    mobile: '+91-9411961610',
    regNo: 'CMO-AGR-2026/108'
  };

  let doctorsDB = JSON.parse(localStorage.getItem('hms_doctors')) || [
    { name: 'Dr. A. K. Gupta (MD Medicine)', spec: 'General Physician', fee: 300 },
    { name: 'Dr. Manish Sharma (MS Ortho)', spec: 'Orthopedics', fee: 500 },
    { name: 'Dr. Neha Agrawal (MS Gynae)', spec: 'Gynaecology', fee: 400 },
    { name: 'Dr. R. K. Singh (MS Gen. Surgery)', spec: 'General Surgery', fee: 500 }
  ];

  let servicesDB = JSON.parse(localStorage.getItem('hms_services')) || [
    { code: 'OPD-01', name: 'OPD Consultation Fee', dept: 'OPD Consultation', rate: 300, docShare: 70 },
    { code: 'OPD-02', name: 'Emergency Consultation', dept: 'OPD Consultation', rate: 500, docShare: 70 },
    { code: 'LAB-01', name: 'Complete Blood Count (CBC)', dept: 'Pathology Lab', rate: 350, docShare: 20 },
    { code: 'LAB-02', name: 'Blood Sugar Fasting / PP', dept: 'Pathology Lab', rate: 150, docShare: 20 },
    { code: 'LAB-03', name: 'Liver Function Test (LFT)', dept: 'Pathology Lab', rate: 650, docShare: 20 },
    { code: 'RAD-01', name: 'Digital X-Ray Chest PA', dept: 'Radiology / X-Ray / USG', rate: 400, docShare: 25 },
    { code: 'RAD-02', name: 'Ultrasound Whole Abdomen (USG)', dept: 'Radiology / X-Ray / USG', rate: 900, docShare: 30 },
    { code: 'BED-01', name: 'General Ward Bed (Per Day)', dept: 'IPD Room / Bed Charges', rate: 1200, docShare: 0 },
    { code: 'BED-02', name: 'Private AC Room (Per Day)', dept: 'IPD Room / Bed Charges', rate: 2500, docShare: 0 },
    { code: 'BED-03', name: 'ICU / Critical Care (Per Day)', dept: 'IPD Room / Bed Charges', rate: 5500, docShare: 10 },
    { code: 'SUR-01', name: 'OT & Minor Surgery Package', dept: 'Surgery / OT Charges', rate: 8500, docShare: 40 },
    { code: 'PRC-01', name: 'ECG / Nebulization / Dressing', dept: 'Nursing & Procedure', rate: 250, docShare: 10 }
  ];

  let bedsDB = JSON.parse(localStorage.getItem('hms_beds')) || [
    { id: 'GW-01', ward: 'General Ward', rate: 1200, status: 'Vacant', uhid: '', patient: '', admDate: '', billNo: '' },
    { id: 'GW-02', ward: 'General Ward', rate: 1200, status: 'Vacant', uhid: '', patient: '', admDate: '', billNo: '' },
    { id: 'GW-03', ward: 'General Ward', rate: 1200, status: 'Vacant', uhid: '', patient: '', admDate: '', billNo: '' },
    { id: 'PVT-101', ward: 'Private AC Room', rate: 2500, status: 'Vacant', uhid: '', patient: '', admDate: '', billNo: '' },
    { id: 'PVT-102', ward: 'Private AC Room', rate: 2500, status: 'Vacant', uhid: '', patient: '', admDate: '', billNo: '' },
    { id: 'ICU-01', ward: 'ICU Ward', rate: 5500, status: 'Vacant', uhid: '', patient: '', admDate: '', billNo: '' }
  ];

  let patientsDB = JSON.parse(localStorage.getItem('hms_patients')) || [
    { uhid: 'UHID-1001', name: 'Walk-in OPD Patient', age: 30, gender: 'Male', contact: '9999999999', blood: 'O+', guardian: '-', address: 'Agra' }
  ];

  let ledgersDB = JSON.parse(localStorage.getItem('hms_ledgers')) || [
    { name: 'Cash in Hand', group: 'Cash-in-Hand', type: 'Asset', dr: 0, cr: 0 },
    { name: 'HDFC Bank A/c', group: 'Bank Accounts', type: 'Asset', dr: 0, cr: 0 },
    { name: 'OPD Income Account', group: 'Direct Incomes', type: 'Income', dr: 0, cr: 0 },
    { name: 'IPD & Lab Income Account', group: 'Direct Incomes', type: 'Income', dr: 0, cr: 0 },
    { name: 'TPA / Insurance Receivables', group: 'Sundry Debtors', type: 'Asset', dr: 0, cr: 0 },
    { name: 'Walk-in OPD Patient', group: 'Sundry Debtors', type: 'Asset', dr: 0, cr: 0 }
  ];

  let hospitalTxnsDB = JSON.parse(localStorage.getItem('hms_txns')) || [];

  document.getElementById('docDate').valueAsDate = new Date();
  document.getElementById('accVchDate').valueAsDate = new Date();

  function setCloudStatus(text, bg, color = '#fff') {
    const badge = document.getElementById('cloudSyncBadge');
    if (badge) { badge.textContent = text; badge.style.background = bg; badge.style.color = color; }
  }

  async function pushToGoogleSheet(sheetName, action, payloadData) {
    if (!GOOGLE_SHEET_WEBAPP_URL) return;
    setCloudStatus("⏳ SYNCING...", "#fef3c7", "#92400e");
    try {
      await fetch(GOOGLE_SHEET_WEBAPP_URL, {
        method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ sheet: sheetName, action: action, ...payloadData })
      });
      setCloudStatus("☁️ SHEET CONNECTED", "#dcfce7", "#15803d");
    } catch (err) {
      setCloudStatus("⚠️ LOCAL MODE", "#fee2e2", "#b91c1c");
    }
  }

  async function pullFromGoogleSheet(sheetName) {
    if (!GOOGLE_SHEET_WEBAPP_URL) return null;
    try {
      const res = await fetch(`${GOOGLE_SHEET_WEBAPP_URL}?sheet=${encodeURIComponent(sheetName)}`);
      const json = await res.json();
      return (json && json.status === "ok") ? json.data : null;
    } catch (err) { return null; }
  }

  async function loadHMSFromGoogleSheet(showAlert = false) {
    setCloudStatus("🔄 LOADING SHEET...", "#dbeafe", "#1e40af");
    try {
      const [gPatients, gServices, gBeds, gLedgers, gBills, gFirm] = await Promise.all([
        pullFromGoogleSheet("Patients"),
        pullFromGoogleSheet("Services"),
        pullFromGoogleSheet("Beds"),
        pullFromGoogleSheet("Ledgers"),
        pullFromGoogleSheet("Bills"),
        pullFromGoogleSheet("Firm_details")
      ]);

      let updated = false;
      if (Array.isArray(gPatients) && gPatients.length > 1) {
        patientsDB = gPatients.slice(1).filter(r => r && r[1]).map((r, i) => ({
          uhid: String(r[0] || `UHID-${1001+i}`), name: String(r[1] || ""), age: parseInt(r[2]) || 0,
          gender: String(r[3] || "Male"), contact: String(r[4] || ""), blood: String(r[5] || "Unknown"),
          guardian: String(r[6] || ""), address: String(r[7] || "")
        }));
        updated = true;
      }
      if (Array.isArray(gServices) && gServices.length > 1) {
        servicesDB = gServices.slice(1).filter(r => r && r[1]).map(r => ({
          code: String(r[0] || "SRV"), name: String(r[1] || ""), dept: String(r[2] || "OPD Consultation"),
          rate: parseFloat(r[3]) || 0, docShare: parseFloat(r[4]) || 0
        }));
        updated = true;
      }
      if (Array.isArray(gBeds) && gBeds.length > 1) {
        bedsDB = gBeds.slice(1).filter(r => r && r[0]).map(r => ({
          id: String(r[0]), ward: String(r[1] || "General Ward"), rate: parseFloat(r[2]) || 1200,
          status: String(r[3] || "Vacant"), uhid: String(r[4] || ""), patient: String(r[5] || ""), admDate: String(r[6] || ""), billNo: String(r[7] || "")
        }));
        updated = true;
      }
      if (Array.isArray(gLedgers) && gLedgers.length > 1) {
        ledgersDB = gLedgers.slice(1).filter(r => r && r[0]).map(r => ({
          name: String(r[0]), group: String(r[1] || "Sundry Debtors"), type: String(r[2] || "Asset"),
          dr: parseFloat(r[3]) || 0, cr: parseFloat(r[4]) || 0
        }));
        updated = true;
      }
      if (Array.isArray(gBills) && gBills.length > 1) {
        hospitalTxnsDB = gBills.slice(1).filter(r => r && r[0]).map(r => {
          let items = [];
          try { items = JSON.parse(r[7] || "[]"); } catch (e) {}
          return {
            date: String(r[0] || ""), type: String(r[1] || "OPD"), billNo: String(r[2] || ""),
            patientName: String(r[3] || ""), gross: parseFloat(r[4]) || 0, advancePaid: parseFloat(r[5]) || 0,
            grandTotal: parseFloat(r[6]) || 0, items: Array.isArray(items) ? items : [], payMode: "Cash", doctor: "-"
          };
        });
        updated = true;
      }
      if (Array.isArray(gFirm) && gFirm.length > 1 && gFirm[1][0]) {
        hospitalDetailsDB.name = String(gFirm[1][0]);
        hospitalDetailsDB.address = String(gFirm[1][1] || hospitalDetailsDB.address);
        hospitalDetailsDB.regNo = String(gFirm[1][2] || hospitalDetailsDB.regNo);
        hospitalDetailsDB.mobile = String(gFirm[1][3] || hospitalDetailsDB.mobile);
      }

      if (updated) syncStorage(false);
      setCloudStatus("☁️ SHEET CONNECTED", "#dcfce7", "#15803d");
      refreshDashboard();
      if (showAlert) alert(updated ? "✅ Google Sheet se Hospital data sync ho gaya!" : "ℹ️ Local database hi up-to-date hai.");
    } catch (e) {
      setCloudStatus("⚠️ LOCAL MODE", "#fee2e2", "#b91c1c");
      refreshDashboard();
    }
  }

  function syncStorage(pushCloud = true) {
    localStorage.setItem('hms_hospital_details', JSON.stringify(hospitalDetailsDB));
    localStorage.setItem('hms_doctors', JSON.stringify(doctorsDB));
    localStorage.setItem('hms_services', JSON.stringify(servicesDB));
    localStorage.setItem('hms_beds', JSON.stringify(bedsDB));
    localStorage.setItem('hms_patients', JSON.stringify(patientsDB));
    localStorage.setItem('hms_ledgers', JSON.stringify(ledgersDB));
    localStorage.setItem('hms_txns', JSON.stringify(hospitalTxnsDB));
    refreshDashboard();

    if (pushCloud && GOOGLE_SHEET_WEBAPP_URL) {
      pushToGoogleSheet("Patients", "replaceAll", {
        rows: [["UHID", "Name", "Age", "Gender", "Mobile", "Blood", "Guardian", "Address"],
          ...patientsDB.map(p => [p.uhid, p.name, p.age, p.gender, p.contact, p.blood, p.guardian, p.address])]
      });
      pushToGoogleSheet("Services", "replaceAll", {
        rows: [["Code", "Name", "Department", "Rate", "DocShare"],
          ...servicesDB.map(s => [s.code, s.name, s.dept, s.rate, s.docShare])]
      });
      pushToGoogleSheet("Beds", "replaceAll", {
        rows: [["BedID", "Ward", "Rate", "Status", "UHID", "Patient", "AdmDate", "BillNo"],
          ...bedsDB.map(b => [b.id, b.ward, b.rate, b.status, b.uhid || "", b.patient || "", b.admDate || "", b.billNo || ""])]
      });
      pushToGoogleSheet("Ledgers", "replaceAll", {
        rows: [["Name", "Group", "Type", "Dr", "Cr"],
          ...ledgersDB.map(l => [l.name, l.group, l.type, l.dr || 0, l.cr || 0])]
      });
    }
  }

  function formatMoney(v) {
    return '₹' + (Number(v) || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function applyHospitalIdentity() {
    document.getElementById('dashHospitalTitle').textContent = hospitalDetailsDB.name;
    document.getElementById('dashHospitalSub').textContent = `${hospitalDetailsDB.address} • Mob: ${hospitalDetailsDB.mobile} • Reg: ${hospitalDetailsDB.regNo}`;
  }

  /* ================= DASHBOARD & NAVIGATION ================= */
  function refreshDashboard() {
    applyHospitalIdentity();
    const sum = (arr, fn) => arr.reduce((a, b) => a + (Number(fn(b)) || 0), 0);
    const opdTotal = sum(hospitalTxnsDB.filter(t => t.type === 'OPD'), t => t.grandTotal);
    const ipdTotal = sum(hospitalTxnsDB.filter(t => t.type === 'IPD'), t => t.grandTotal);
    const liquid = sum(ledgersDB.filter(l => l.group === 'Cash-in-Hand' || l.group === 'Bank Accounts'), l => (l.dr || 0) - (l.cr || 0));
    const receivables = sum(ledgersDB.filter(l => l.group === 'Sundry Debtors'), l => Math.max(0, (l.dr || 0) - (l.cr || 0)));
    const occupiedBeds = bedsDB.filter(b => b.status === 'Occupied').length;
    const vacantBeds = bedsDB.length - occupiedBeds;
    const gatePassCount = hospitalTxnsDB.filter(t => t.gatePassNo || t.ipdStatus === 'Discharged').length;

    document.getElementById('kpiOpd').textContent = formatMoney(opdTotal);
    document.getElementById('kpiIpd').textContent = formatMoney(ipdTotal);
    document.getElementById('kpiLiquid').textContent = formatMoney(liquid);
    document.getElementById('kpiReceivables').textContent = formatMoney(receivables);
    document.getElementById('kpiPatientsCount').textContent = patientsDB.length;
    document.getElementById('kpiAdmitted').textContent = occupiedBeds;
    document.getElementById('kpiBeds').textContent = `${vacantBeds} / ${bedsDB.length}`;
    document.getElementById('kpiGatePasses').textContent = gatePassCount;

    const recentBody = document.getElementById('dashRecentBody');
    const recent = hospitalTxnsDB.slice().reverse().slice(0, 15);
    if (!recent.length) {
      recentBody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding:16px; color:#64748b;">Abhi koi OPD/IPD bill nahi bana hai. <b>[F8]</b> se OPD ya <b>[F9]</b> se IPD bill banayein.</td></tr>`;
    } else {
      recentBody.innerHTML = recent.map(t => {
        const due = Math.max(0, (t.grandTotal || 0) - (t.advancePaid || 0));
        return `
        <tr>
          <td><strong>${t.billNo}</strong></td>
          <td>${t.date ? t.date.split('-').reverse().join('/') : '-'}</td>
          <td><span style="padding:2px 6px; border-radius:4px; font-size:10px; font-weight:bold; background:${t.type==='IPD'?'#fef3c7':'#dbeafe'}; color:${t.type==='IPD'?'#92400e':'#1e40af'};">${t.type}</span></td>
          <td><strong>${t.patientName}</strong> <small style="color:#64748b;">(${t.uhid || 'WALK-IN'})</small></td>
          <td>${t.doctor || '-'}</td>
          <td>${t.bed || 'OPD'}</td>
          <td class="num"><strong>${formatMoney(t.grandTotal)}</strong></td>
          <td class="num" style="color:${(t.payMode==='Credit' && due>0)?'#c43d46':'#16845b'}; font-weight:bold;">${t.payMode==='Credit' ? formatMoney(due) : '₹0.00'}</td>
          <td style="white-space:nowrap;">
            <button class="btn-grid-action btn-grid-edit" onclick="reprintTxnByBillNo('${t.billNo}', '${t.type==='IPD'?'2':'1'}')">🖨️ Bill</button>
            <button class="btn-grid-action" style="background:#1d4ed8; color:#fff;" onclick="reprintTxnByBillNo('${t.billNo}', '5')">🪪 Gate Pass</button>
          </td>
        </tr>`;
      }).join('');
    }
  }

  function showScreen(screen) {
    currentActiveScreen = screen;
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    ['screenDash', 'screenBilling', 'screenBeds', 'screenServiceRegister', 'screenLedger', 'screenVoucher', 'screenReports'].forEach(id => {
      document.getElementById(id).style.display = 'none';
    });

    if (screen === 'dash') {
      document.getElementById('screenDash').style.display = 'block';
      document.querySelectorAll('.nav-btn')[0].classList.add('active');
      refreshDashboard();
    } else if (screen === 'billing') {
      document.getElementById('screenBilling').style.display = 'block';
      document.querySelectorAll('.nav-btn')[activeBillType === 'OPD' ? 1 : 2].classList.add('active');
    } else if (screen === 'beds') {
      document.getElementById('screenBeds').style.display = 'block';
      document.querySelectorAll('.nav-btn')[5].classList.add('active');
    } else if (screen === 'serviceReg') {
      document.getElementById('screenServiceRegister').style.display = 'block';
      document.querySelectorAll('.nav-btn')[6].classList.add('active');
    } else if (screen === 'ledger') {
      document.getElementById('screenLedger').style.display = 'block';
      document.querySelectorAll('.nav-btn')[7].classList.add('active');
      initLedgerScreen();
    } else if (screen === 'voucher') {
      document.getElementById('screenVoucher').style.display = 'block';
      document.querySelectorAll('.nav-btn')[8].classList.add('active');
    } else if (screen === 'reports') {
      document.getElementById('screenReports').style.display = 'block';
      document.querySelectorAll('.nav-btn')[9].classList.add('active');
    }
  }

  /* ================= OPD & IPD BILLING FLOW ================= */
  function populateDoctorsAndBeds() {
    const docSel = document.getElementById('docDoctor');
    docSel.innerHTML = doctorsDB.map(d => `<option value="${d.name}">${d.name}</option>`).join('');

    const bedSel = document.getElementById('docBed');
    bedSel.innerHTML = `<option value="">-- No Bed / Daycare --</option>` +
      bedsDB.map(b => `<option value="${b.id}" ${b.status === 'Occupied' ? 'disabled' : ''}>${b.id} - ${b.ward} (₹${b.rate}/day) [${b.status}]</option>`).join('');
  }

  function updateBillSequence() {
    if (modifyingBillNo) return;
    const prefix = activeBillType === 'OPD' ? 'OPD26-' : 'IPD26-';
    let maxSeq = 0;
    hospitalTxnsDB.forEach(t => {
      if (t.billNo && t.billNo.startsWith(prefix)) {
        const n = parseInt(t.billNo.slice(prefix.length), 10) || 0;
        if (n > maxSeq) maxSeq = n;
      }
    });
    document.getElementById('displayInvNo').value = prefix + String(maxSeq + 1).padStart(5, '0');
  }

  function openBilling(type) {
    activeBillType = type;
    modifyingBillNo = null;
    resetBillingForm();
    populateDoctorsAndBeds();

    const screen = document.getElementById('screenBilling');
    const heading = document.getElementById('billHeading');
    const bedGrp = document.getElementById('grpBedSelect');
    const disGrp = document.getElementById('grpDisDate');
    const statusGrp = document.getElementById('grpIpdStatus');
    const gpBtn = document.getElementById('btnPrintGatePassTop');
    const fmtSel = document.getElementById('salePrintFormatSelect');

    if (type === 'IPD') {
      screen.classList.add('ipd-mode');
      heading.textContent = '🏥 IPD ADMISSION, WARD & FINAL BILLING (F9)';
      document.getElementById('lblAdmDate').textContent = 'Admission Date';
      document.getElementById('lblBillNo').textContent = 'IPD Reg / Bill No *';
      bedGrp.style.display = 'flex';
      disGrp.style.display = 'flex';
      statusGrp.style.display = 'flex';
      gpBtn.style.display = 'inline-block';
      document.getElementById('docDisDate').valueAsDate = new Date();
      fmtSel.value = '2';
    } else {
      screen.classList.remove('ipd-mode');
      heading.textContent = '🩺 OPD REGISTRATION & CONSULTATION BILLING (F8)';
      document.getElementById('lblAdmDate').textContent = 'Visit Date';
      document.getElementById('lblBillNo').textContent = 'OPD Bill No *';
      bedGrp.style.display = 'none';
      disGrp.style.display = 'none';
      statusGrp.style.display = 'none';
      gpBtn.style.display = 'none';
      fmtSel.value = '1';
    }

    updateBillSequence();
    showScreen('billing');
    setTimeout(() => {
      const p = document.getElementById('partyName');
      p.focus();
      triggerPatientSearch('');
    }, 50);
  }

  document.getElementById('docBed').addEventListener('change', function() {
    const bed = bedsDB.find(b => b.id === this.value);
    if (!bed) return;
    const exists = activeBillRows.some(r => r.service.includes(bed.id));
    if (!exists) {
      activeBillRows.push({
        code: bed.id,
        service: `${bed.ward} (${bed.id}) Bed Charge`,
        dept: 'IPD Room / Bed Charges',
        qty: 1,
        rate: bed.rate,
        disc: 0,
        amount: bed.rate,
        docShare: 0
      });
      renderBillGrid();
      calcBillTotals();
    }
  });

  /* ================= PATIENT SEARCH & MASTER (F2 / F3) ================= */
  let filteredPatients = [];
  let selectedPtIdx = 0;
  const partyInput = document.getElementById('partyName');

  function triggerPatientSearch(q) {
    const clean = q.replace(/^%/, '').toLowerCase();
    filteredPatients = patientsDB.filter(p =>
      !clean || p.name.toLowerCase().includes(clean) || p.uhid.toLowerCase().includes(clean) || (p.contact || '').includes(clean)
    );
    const tbody = document.getElementById('partySearchTableBody');
    const popup = document.getElementById('partySearchPopup');
    tbody.innerHTML = '';

    if (!filteredPatients.length) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#b91c1c; padding:8px;">Patient nahi mila! Press <b>[F2]</b> to Register New Patient</td></tr>`;
      popup.style.display = 'block';
      return;
    }

    selectedPtIdx = 0;
    filteredPatients.forEach((p, idx) => {
      const l = ledgersDB.find(x => x.name.toLowerCase() === p.name.toLowerCase());
      const due = l ? Math.max(0, (l.dr || 0) - (l.cr || 0)) : 0;
      const tr = document.createElement('tr');
      if (idx === 0) tr.className = 'selected';
      tr.innerHTML = `<td><strong>${p.uhid}</strong></td><td><strong>${p.name}</strong></td><td>${p.age}Y / ${p.gender}</td><td>${p.contact || '-'}</td><td style="color:${due>0?'#c43d46':'#16845b'}; font-weight:bold;">₹${due.toFixed(2)}</td>`;
      tr.onclick = () => selectPatientFromSearch(idx);
      tbody.appendChild(tr);
    });
    popup.style.display = 'block';
  }

  partyInput.addEventListener('focus', function() { triggerPatientSearch(this.value.trim()); });
  partyInput.addEventListener('input', function() { triggerPatientSearch(this.value.trim()); });
  partyInput.addEventListener('keydown', function(e) {
    const popup = document.getElementById('partySearchPopup');
    if (popup.style.display === 'block') {
      const rows = popup.querySelectorAll('tbody tr');
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (selectedPtIdx < filteredPatients.length - 1) {
          selectedPtIdx++;
          rows.forEach((r, i) => r.classList.toggle('selected', i === selectedPtIdx));
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (selectedPtIdx > 0) {
          selectedPtIdx--;
          rows.forEach((r, i) => r.classList.toggle('selected', i === selectedPtIdx));
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredPatients.length > 0) selectPatientFromSearch(selectedPtIdx);
        else openPatientModal(false, this.value.trim());
      }
    }
  });

  function selectPatientFromSearch(idx) {
    const p = filteredPatients[idx];
    if (!p) return;
    document.getElementById('partyName').value = p.name;
    document.getElementById('partyMobile').value = p.contact || '';
    document.getElementById('partySearchPopup').style.display = 'none';
    showPatientStrip(p);
    document.getElementById('docDoctor').focus();
  }

  function showPatientStrip(p) {
    const strip = document.getElementById('patientDatabaseDetails');
    if (!p) { strip.style.display = 'none'; return; }
    const l = ledgersDB.find(x => x.name.toLowerCase() === p.name.toLowerCase());
    const due = l ? Math.max(0, (l.dr || 0) - (l.cr || 0)) : 0;
    document.getElementById('ptDbName').textContent = `${p.uhid} — ${p.name}`;
    document.getElementById('ptDbAgeSex').textContent = `${p.age} Yrs / ${p.gender} / ${p.blood || 'N/A'}`;
    document.getElementById('ptDbMobile').textContent = p.contact || '-';
    document.getElementById('ptDbAddress').textContent = `${p.address || '-'} (${p.guardian || '-'})`;
    document.getElementById('ptDbDue').textContent = formatMoney(due);
    strip.style.display = 'grid';
  }

  function openPatientModal(isEdit, nameVal) {
    document.getElementById('partySearchPopup').style.display = 'none';
    const modal = document.getElementById('patientMasterModal');
    const head = document.getElementById('ptModalHead');
    const title = document.getElementById('ptModalTitle');

    if (isEdit) {
      const p = patientsDB.find(x => x.name.toLowerCase() === (nameVal || '').toLowerCase());
      if (!p) { alert('Edit karne ke liye valid patient select karein!'); return; }
      head.style.background = 'var(--warning)';
      title.textContent = `Edit Patient Record (F3): ${p.uhid}`;
      document.getElementById('pm_origUhid').value = p.uhid;
      document.getElementById('pm_uhid').value = p.uhid;
      document.getElementById('pm_name').value = p.name;
      document.getElementById('pm_age').value = p.age;
      document.getElementById('pm_gender').value = p.gender;
      document.getElementById('pm_contact').value = p.contact;
      document.getElementById('pm_blood').value = p.blood || 'Unknown';
      document.getElementById('pm_guardian').value = p.guardian || '';
      document.getElementById('pm_address').value = p.address || '';
    } else {
      head.style.background = 'var(--tally-blue)';
      title.textContent = 'Register New Patient (F2)';
      document.getElementById('pm_origUhid').value = '';
      document.getElementById('pm_uhid').value = 'UHID-' + (1001 + patientsDB.length);
      document.getElementById('pm_name').value = nameVal || '';
      document.getElementById('pm_age').value = '';
      document.getElementById('pm_gender').value = 'Male';
      document.getElementById('pm_contact').value = '';
      document.getElementById('pm_blood').value = 'Unknown';
      document.getElementById('pm_guardian').value = '';
      document.getElementById('pm_address').value = '';
    }
    modal.style.display = 'flex';
    setTimeout(() => document.getElementById('pm_name').focus(), 50);
  }

  function closePatientModal() { document.getElementById('patientMasterModal').style.display = 'none'; }

  function savePatientRecord() {
    const origUhid = document.getElementById('pm_origUhid').value;
    const uhid = document.getElementById('pm_uhid').value;
    const name = document.getElementById('pm_name').value.trim();
    const age = parseInt(document.getElementById('pm_age').value) || 0;
    const gender = document.getElementById('pm_gender').value;
    const contact = document.getElementById('pm_contact').value.trim();
    const blood = document.getElementById('pm_blood').value;
    const guardian = document.getElementById('pm_guardian').value.trim();
    const address = document.getElementById('pm_address').value.trim();

    if (!name) { alert('Patient Name zaroori hai!'); return; }

    const rec = { uhid, name, age, gender, contact, blood, guardian, address };
    if (origUhid) {
      const idx = patientsDB.findIndex(x => x.uhid === origUhid);
      if (idx > -1) patientsDB[idx] = rec;
    } else {
      patientsDB.push(rec);
      if (!ledgersDB.some(l => l.name.toLowerCase() === name.toLowerCase())) {
        ledgersDB.push({ name, group: 'Sundry Debtors', type: 'Asset', dr: 0, cr: 0 });
      }
    }
    syncStorage();
    closePatientModal();
    if (document.getElementById('screenBilling').style.display === 'block') {
      document.getElementById('partyName').value = name;
      document.getElementById('partyMobile').value = contact;
      showPatientStrip(rec);
      document.getElementById('docDoctor').focus();
    }
  }

  /* ================= SERVICE / TEST SEARCH & ENTRY ================= */
  let filteredServices = [];
  let selectedSrvIdx = 0;
  const serviceInput = document.getElementById('entryItem');

  function showServicesPopup(raw) {
    const q = String(raw || '').trim().replace(/^%/, '').toLowerCase();
    filteredServices = servicesDB.filter(s =>
      !q || s.name.toLowerCase().includes(q) || s.dept.toLowerCase().includes(q) || s.code.toLowerCase().includes(q)
    );
    const tbody = document.getElementById('searchTableBody');
    const popup = document.getElementById('searchPopup');
    tbody.innerHTML = '';

    if (!filteredServices.length) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#b91c1c; padding:8px;">Service nahi mili! Press <b>[F2]</b> to Create New Service</td></tr>`;
      popup.style.display = 'block';
      return;
    }
    selectedSrvIdx = 0;
    filteredServices.forEach((s, idx) => {
      const tr = document.createElement('tr');
      if (idx === 0) tr.className = 'selected';
      tr.innerHTML = `<td>${s.code}</td><td><strong>${s.name}</strong></td><td>${s.dept}</td><td>${s.docShare}%</td><td class="num"><strong>₹${s.rate.toFixed(2)}</strong></td>`;
      tr.onclick = () => selectServiceFromSearch(idx);
      tbody.appendChild(tr);
    });
    popup.style.display = 'block';
  }

  serviceInput.addEventListener('input', function() { showServicesPopup(this.value); });
  serviceInput.addEventListener('focus', function() { showServicesPopup(this.value); });

  serviceInput.addEventListener('keydown', function(e) {
    const popup = document.getElementById('searchPopup');
    if (popup.style.display === 'block') {
      const rows = popup.querySelectorAll('tbody tr');
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (selectedSrvIdx < filteredServices.length - 1) {
          selectedSrvIdx++;
          rows.forEach((r, i) => r.classList.toggle('selected', i === selectedSrvIdx));
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (selectedSrvIdx > 0) {
          selectedSrvIdx--;
          rows.forEach((r, i) => r.classList.toggle('selected', i === selectedSrvIdx));
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredServices.length > 0) selectServiceFromSearch(selectedSrvIdx);
        else openServiceModal(false, this.value.trim());
      }
    }
  });

  function selectServiceFromSearch(idx) {
    const s = filteredServices[idx];
    if (!s) return;
    activeServiceObj = s;
    document.getElementById('entryItem').value = s.name;
    document.getElementById('entryDept').value = s.dept;
    document.getElementById('entryQty').value = 1;
    let rateToUse = s.rate;
    if (s.code === 'OPD-01') {
      const doc = doctorsDB.find(d => d.name === document.getElementById('docDoctor').value);
      if (doc && doc.fee) rateToUse = doc.fee;
    }
    document.getElementById('entryRate').value = rateToUse.toFixed(2);
    document.getElementById('entryDisc').value = '0.00';
    recalcEntryAmount();
    document.getElementById('searchPopup').style.display = 'none';
    const q = document.getElementById('entryQty');
    q.focus(); q.select();
  }

  function recalcEntryAmount() {
    const qty = parseFloat(document.getElementById('entryQty').value) || 0;
    const rate = parseFloat(document.getElementById('entryRate').value) || 0;
    const disc = parseFloat(document.getElementById('entryDisc').value) || 0;
    const net = (qty * rate) * (1 - disc / 100);
    document.getElementById('entryAmount').value = net.toFixed(2);
  }
  ['entryQty', 'entryRate', 'entryDisc'].forEach(id => document.getElementById(id).addEventListener('input', recalcEntryAmount));

  function addServiceToGrid() {
    const name = document.getElementById('entryItem').value.trim();
    if (!name) return;
    const qty = parseFloat(document.getElementById('entryQty').value) || 1;
    const rate = parseFloat(document.getElementById('entryRate').value) || 0;
    const disc = parseFloat(document.getElementById('entryDisc').value) || 0;
    const amount = (qty * rate) * (1 - disc / 100);

    const row = {
      code: activeServiceObj ? activeServiceObj.code : 'SRV',
      service: name,
      dept: document.getElementById('entryDept').value || 'General',
      qty, rate, disc, amount,
      docShare: activeServiceObj ? (activeServiceObj.docShare || 0) : 0
    };

    if (editingRowIndex >= 0) {
      activeBillRows[editingRowIndex] = row;
      editingRowIndex = -1;
      document.getElementById('btnAddRow').textContent = 'Add';
    } else {
      activeBillRows.push(row);
    }

    renderBillGrid();
    calcBillTotals();
    activeServiceObj = null;
    ['entryItem', 'entryDept', 'entryAmount'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('entryQty').value = 1;
    document.getElementById('entryRate').value = '0.00';
    document.getElementById('entryDisc').value = '0.00';
    document.getElementById('entryItem').focus();
  }

  function renderBillGrid() {
    const body = document.getElementById('billGridBody');
    body.innerHTML = activeBillRows.map((r, i) => `
      <tr>
        <td>${i + 1}</td>
        <td><strong>${r.service}</strong></td>
        <td>${r.dept}</td>
        <td class="num">${r.qty}</td>
        <td class="num">₹${r.rate.toFixed(2)}</td>
        <td class="num">${r.disc}%</td>
        <td class="num"><strong>₹${r.amount.toFixed(2)}</strong></td>
        <td style="text-align:center;">
          <button class="btn-grid-action btn-grid-edit" onclick="editGridRow(${i})">Edit</button>
          <button class="btn-grid-action btn-grid-del" onclick="deleteGridRow(${i})">Del</button>
        </td>
      </tr>
    `).join('');
  }

  function editGridRow(idx) {
    const r = activeBillRows[idx];
    if (!r) return;
    editingRowIndex = idx;
    document.getElementById('entryItem').value = r.service;
    document.getElementById('entryDept').value = r.dept;
    document.getElementById('entryQty').value = r.qty;
    document.getElementById('entryRate').value = r.rate.toFixed(2);
    document.getElementById('entryDisc').value = r.disc;
    recalcEntryAmount();
    document.getElementById('btnAddRow').textContent = 'Update';
    document.getElementById('entryQty').focus();
  }

  function deleteGridRow(idx) {
    activeBillRows.splice(idx, 1);
    renderBillGrid();
    calcBillTotals();
  }

  function calcBillTotals() {
    const gross = activeBillRows.reduce((s, r) => s + r.amount, 0);
    const disc = parseFloat(document.getElementById('billDiscount').value) || 0;
    const adv = parseFloat(document.getElementById('advancePaid').value) || 0;
    const net = Math.max(0, gross - disc - adv);
    document.getElementById('subTaxable').value = gross.toFixed(2);
    document.getElementById('grandTotal').value = Math.round(net).toFixed(2);
  }

  function postLedger(name, amt, type) {
    let l = ledgersDB.find(x => x.name.toLowerCase() === name.toLowerCase());
    if (!l) {
      l = { name, group: 'Sundry Debtors', type: 'Asset', dr: 0, cr: 0 };
      ledgersDB.push(l);
    }
    if (type === 'Dr') l.dr += amt;
    else l.cr += amt;
  }

  function saveHospitalBill() {
    if (!activeBillRows.length) { alert('Bill me kam se kam ek service / charge add karein!'); return; }
    const patientName = document.getElementById('partyName').value.trim();
    if (!patientName) { alert('Patient Name zaroori hai!'); document.getElementById('partyName').focus(); return; }

    const billNo = document.getElementById('displayInvNo').value.trim();
    const date = document.getElementById('docDate').value || new Date().toISOString().split('T')[0];
    const disDate = activeBillType === 'IPD' ? (document.getElementById('docDisDate').value || date) : date;
    const doctor = document.getElementById('docDoctor').value;
    const bedId = activeBillType === 'IPD' ? document.getElementById('docBed').value : '';
    const ipdStatus = activeBillType === 'IPD' ? document.getElementById('docIpdStatus').value : 'OPD';
    const payMode = document.getElementById('docPayMode').value;
    const gross = parseFloat(document.getElementById('subTaxable').value) || 0;
    const disc = parseFloat(document.getElementById('billDiscount').value) || 0;
    const advancePaid = parseFloat(document.getElementById('advancePaid').value) || 0;
    const netPayable = parseFloat(document.getElementById('grandTotal').value) || 0;
    const totalBilled = Math.max(0, gross - disc);
    const ptObj = patientsDB.find(p => p.name.toLowerCase() === patientName.toLowerCase());

    if (modifyingBillNo) {
      hospitalTxnsDB = hospitalTxnsDB.filter(t => t.billNo !== modifyingBillNo);
    }

    // Bed status handling
    if (activeBillType === 'IPD' && bedId) {
      const bed = bedsDB.find(b => b.id === bedId);
      if (bed) {
        if (ipdStatus === 'Discharged') {
          bed.status = 'Vacant'; bed.uhid = ''; bed.patient = ''; bed.admDate = ''; bed.billNo = '';
        } else {
          bed.status = 'Occupied'; bed.uhid = ptObj ? ptObj.uhid : 'IPD-PT'; bed.patient = patientName; bed.admDate = date; bed.billNo = billNo;
        }
      }
    }

    const incomeHead = activeBillType === 'OPD' ? 'OPD Income Account' : 'IPD & Lab Income Account';
    postLedger(incomeHead, totalBilled, 'Cr');
    if (advancePaid > 0) postLedger('Cash in Hand', advancePaid, 'Dr');
    if (netPayable > 0) {
      const drHead = (payMode === 'Credit') ? patientName : (payMode === 'TPA / Insurance' ? 'TPA / Insurance Receivables' : (payMode === 'Cash' ? 'Cash in Hand' : 'HDFC Bank A/c'));
      postLedger(drHead, netPayable, 'Dr');
    }

    const gatePassNo = (activeBillType === 'IPD' && ipdStatus === 'Discharged') ? ('GP-' + billNo.replace(/[^0-9]/g, '')) : '';

    const txn = {
      billNo, date, disDate, type: activeBillType, ipdStatus, gatePassNo,
      uhid: ptObj ? ptObj.uhid : 'WALK-IN',
      patientName,
      mobile: document.getElementById('partyMobile').value || (ptObj ? ptObj.contact : '-'),
      ageSex: ptObj ? `${ptObj.age}Y / ${ptObj.gender}` : '-',
      guardian: ptObj ? ptObj.guardian : '-',
      address: ptObj ? ptObj.address : '-',
      doctor, bed: bedId, payMode,
      diagnosis: document.getElementById('docDiagnosis').value,
      vitals: document.getElementById('docVitals').value,
      advice: document.getElementById('docAdvice').value,
      items: JSON.parse(JSON.stringify(activeBillRows)),
      gross, disc, advancePaid, grandTotal: totalBilled, netBalance: netPayable
    };

    hospitalTxnsDB.push(txn);
    lastSavedBillSnapshot = txn;
    syncStorage(true);

    if (GOOGLE_SHEET_WEBAPP_URL) {
      pushToGoogleSheet("Bills", "appendRow", {
        row: [date, activeBillType, billNo, patientName, gross, advancePaid, totalBilled, JSON.stringify(txn.items)]
      });
    }

    if (ipdStatus === 'Discharged') {
      if (confirm(`✅ Patient Discharged & Bill '${billNo}' Saved!\nKya aap abhi GATE PASS (Format 5) Print karna chahte hain?`)) {
        document.getElementById('salePrintFormatSelect').value = '5';
        openPrintPreview(true);
      }
    } else if (confirm(`✅ ${activeBillType} Bill '${billNo}' Saved!\nKya aap abhi Receipt / Slip Print karna chahte hain?`)) {
      openPrintPreview(true);
    }
    resetBillingForm();
    updateBillSequence();
  }

  function resetBillingForm() {
    activeBillRows = [];
    editingRowIndex = -1;
    modifyingBillNo = null;
    document.getElementById('btnAddRow').textContent = 'Add';
    renderBillGrid();
    ['partyName', 'partyMobile', 'docDiagnosis', 'docVitals', 'docAdvice', 'entryItem', 'entryDept', 'entryAmount'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('billDiscount').value = '0.00';
    document.getElementById('advancePaid').value = '0.00';
    document.getElementById('subTaxable').value = '0.00';
    document.getElementById('grandTotal').value = '0.00';
    document.getElementById('patientDatabaseDetails').style.display = 'none';
  }

  function promptBillModify() {
    const no = prompt('Modify / Discharge karne ke liye OPD / IPD Bill Number enter karein:');
    if (!no) return;
    const txn = hospitalTxnsDB.find(t => t.billNo.toLowerCase() === no.trim().toLowerCase());
    if (!txn) { alert('Bill Number nahi mila!'); return; }
    openBilling(txn.type);
    modifyingBillNo = txn.billNo;
    document.getElementById('displayInvNo').value = txn.billNo;
    document.getElementById('docDate').value = txn.date;
    if (txn.disDate) document.getElementById('docDisDate').value = txn.disDate;
    document.getElementById('partyName').value = txn.patientName;
    document.getElementById('partyMobile').value = txn.mobile || '';
    document.getElementById('docDoctor').value = txn.doctor;
    if (txn.ipdStatus) document.getElementById('docIpdStatus').value = txn.ipdStatus;
    document.getElementById('docPayMode').value = txn.payMode;
    document.getElementById('docDiagnosis').value = txn.diagnosis || '';
    document.getElementById('docVitals').value = txn.vitals || '';
    document.getElementById('docAdvice').value = txn.advice || '';
    document.getElementById('billDiscount').value = (txn.disc || 0).toFixed(2);
    document.getElementById('advancePaid').value = (txn.advancePaid || 0).toFixed(2);
    activeBillRows = JSON.parse(JSON.stringify(txn.items || []));
    renderBillGrid();
    calcBillTotals();
  }

  function openGatePassQuick() {
    const ipdBills = hospitalTxnsDB.filter(t => t.type === 'IPD');
    if (!ipdBills.length) {
      alert('Abhi koi IPD Admission / Bill record nahi hai. Pehle [F9] IPD Admission banayein.');
      return;
    }
    const lastIpd = ipdBills[ipdBills.length - 1];
    const billNo = prompt('Gate Pass print karne ke liye IPD Bill No enter karein:', lastIpd.billNo);
    if (!billNo) return;
    const found = hospitalTxnsDB.find(t => t.billNo.toLowerCase() === billNo.trim().toLowerCase());
    if (!found) { alert('Bill nahi mila!'); return; }
    reprintTxnByBillNo(found.billNo, '5');
  }

  function openGatePassForCurrent() {
    document.getElementById('salePrintFormatSelect').value = '5';
    openPrintPreview(false);
  }

  /* ================= BED & WARD SCREEN ================= */
  function openBedScreen() {
    showScreen('beds');
    const container = document.getElementById('wardGridContainer');
    container.innerHTML = bedsDB.map((b, idx) => `
      <div class="bed-card ${b.status === 'Occupied' ? 'occupied' : 'vacant'}" onclick="handleBedClick(${idx})">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="font-size:15px;">${b.id}</strong>
          <span class="bed-badge ${b.status === 'Occupied' ? 'occupied' : 'vacant'}">${b.status.toUpperCase()}</span>
        </div>
        <div style="font-size:11.5px; color:#475569; margin-top:4px;">${b.ward} • ₹${b.rate}/day</div>
        <hr style="border:none; border-top:1px solid #e2e8f0; margin:6px 0;">
        ${b.status === 'Occupied'
          ? `<div style="font-weight:bold; color:#991b1b;">${b.patient} (${b.uhid})</div><small style="color:#64748b;">Adm: ${b.admDate} | Click for Discharge &amp; Gate Pass</small>`
          : `<div style="color:#15803d; font-weight:600;">Available for Admission</div><small style="color:#64748b;">Click to Admit Patient</small>`
        }
      </div>
    `).join('');
  }

  function handleBedClick(idx) {
    const b = bedsDB[idx];
    if (!b) return;
    if (b.status === 'Vacant') {
      openBilling('IPD');
      document.getElementById('docBed').value = b.id;
      document.getElementById('docBed').dispatchEvent(new Event('change'));
    } else {
      if (confirm(`Bed ${b.id} par admitted patient '${b.patient}' ko Discharge karke Bed Vacant aur Gate Pass generate karna chahte hain?`)) {
        const linkedBillNo = b.billNo;
        b.status = 'Vacant';
        b.patient = '';
        b.uhid = '';
        b.admDate = '';
        b.billNo = '';
        const txn = hospitalTxnsDB.find(t => t.billNo === linkedBillNo);
        if (txn) {
          txn.ipdStatus = 'Discharged';
          txn.disDate = new Date().toISOString().split('T')[0];
          txn.gatePassNo = 'GP-' + txn.billNo.replace(/[^0-9]/g, '');
        }
        syncStorage(true);
        openBedScreen();
        if (txn) reprintTxnByBillNo(txn.billNo, '5');
      }
    }
  }

  function addNewBedPrompt() {
    const id = prompt('Enter New Bed ID (e.g. ICU-02 or PVT-103):');
    if (!id) return;
    const ward = prompt('Enter Ward Name (e.g. General Ward / Private AC Room / ICU Ward):', 'General Ward');
    const rate = parseFloat(prompt('Enter Per Day Bed Charge (₹):', '1200')) || 1200;
    bedsDB.push({ id: id.trim().toUpperCase(), ward: ward || 'General Ward', rate, status: 'Vacant', uhid: '', patient: '', admDate: '', billNo: '' });
    syncStorage(true);
    openBedScreen();
  }

  /* ================= SERVICE MASTER & LEDGER (F2/F3/F4) ================= */
  function openServiceModal(isEdit, nameVal) {
    document.getElementById('searchPopup').style.display = 'none';
    const modal = document.getElementById('serviceMasterModal');
    if (isEdit) {
      const s = servicesDB.find(x => x.name.toLowerCase() === (nameVal || '').toLowerCase());
      if (!s) { alert('Edit karne ke liye service select karein!'); return; }
      document.getElementById('srvModalTitle').textContent = `Edit Service (F3): ${s.name}`;
      document.getElementById('sm_origName').value = s.name;
      document.getElementById('sm_code').value = s.code;
      document.getElementById('sm_dept').value = s.dept;
      document.getElementById('sm_name').value = s.name;
      document.getElementById('sm_rate').value = s.rate;
      document.getElementById('sm_docShare').value = s.docShare || 0;
    } else {
      document.getElementById('srvModalTitle').textContent = 'Create New Hospital Service / Test (F2)';
      document.getElementById('sm_origName').value = '';
      document.getElementById('sm_code').value = 'SRV-' + (10 + servicesDB.length);
      document.getElementById('sm_name').value = nameVal || '';
      document.getElementById('sm_rate').value = '0.00';
      document.getElementById('sm_docShare').value = '0';
    }
    modal.style.display = 'flex';
    setTimeout(() => document.getElementById('sm_name').focus(), 50);
  }

  function closeServiceModal() { document.getElementById('serviceMasterModal').style.display = 'none'; }

  function saveServiceRecord() {
    const orig = document.getElementById('sm_origName').value;
    const code = document.getElementById('sm_code').value.trim();
    const dept = document.getElementById('sm_dept').value;
    const name = document.getElementById('sm_name').value.trim();
    const rate = parseFloat(document.getElementById('sm_rate').value) || 0;
    const docShare = parseFloat(document.getElementById('sm_docShare').value) || 0;

    if (!name) { alert('Service Name zaroori hai!'); return; }
    const obj = { code, name, dept, rate, docShare };
    if (orig) {
      const idx = servicesDB.findIndex(x => x.name.toLowerCase() === orig.toLowerCase());
      if (idx > -1) servicesDB[idx] = obj;
    } else {
      servicesDB.push(obj);
    }
    syncStorage(true);
    closeServiceModal();
    if (document.getElementById('screenServiceRegister').style.display === 'block') openServiceRegisterScreen();
    if (document.getElementById('screenBilling').style.display === 'block') {
      activeServiceObj = obj;
      document.getElementById('entryItem').value = obj.name;
      document.getElementById('entryDept').value = obj.dept;
      document.getElementById('entryRate').value = obj.rate.toFixed(2);
      recalcEntryAmount();
      document.getElementById('entryQty').focus();
    }
  }

  function openServiceRegisterScreen() {
    showScreen('serviceReg');
    const sel = document.getElementById('selRegService');
    sel.innerHTML = servicesDB.map(s => `<option value="${s.name}">${s.name} (${s.dept}) - ₹${s.rate}</option>`).join('');
    if (!document.getElementById('regFromDate').value) document.getElementById('regFromDate').value = '2026-04-01';
    if (!document.getElementById('regToDate').value) document.getElementById('regToDate').value = new Date().toISOString().split('T')[0];
    renderServiceRegister();
  }

  function renderServiceRegister() {
    const srv = document.getElementById('selRegService').value;
    const from = document.getElementById('regFromDate').value;
    const to = document.getElementById('regToDate').value;
    const body = document.getElementById('serviceRegBody');
    let rows = [];
    hospitalTxnsDB.forEach(t => {
      if ((from && t.date < from) || (to && t.date > to)) return;
      (t.items || []).forEach(i => {
        if (i.service === srv) rows.push({ billNo: t.billNo, date: t.date, patient: t.patientName, doctor: t.doctor, qty: i.qty, amount: i.amount });
      });
    });
    body.innerHTML = rows.length
      ? rows.map(r => `<tr><td><strong>${r.billNo}</strong></td><td>${r.date}</td><td>${r.patient}</td><td>${r.doctor}</td><td class="num">${r.qty}</td><td class="num"><strong>₹${r.amount.toFixed(2)}</strong></td></tr>`).join('')
      : `<tr><td colspan="6" style="text-align:center; padding:14px; color:#64748b;">Selected period me is service ki koi entry nahi mili.</td></tr>`;
  }

  /* ================= DOCTOR SUB-MASTER ================= */
  function openSubMaster(type, isEdit) {
    const sel = document.getElementById('docDoctor');
    const cur = sel.value;
    if (isEdit) {
      const d = doctorsDB.find(x => x.name === cur);
      if (!d) return;
      document.getElementById('subModalTitle').textContent = 'Edit Doctor (F3)';
      document.getElementById('sub_origVal').value = d.name;
      document.getElementById('sub_val').value = d.name;
      document.getElementById('sub_spec').value = d.spec || '';
      document.getElementById('sub_fee').value = d.fee || 300;
    } else {
      document.getElementById('subModalTitle').textContent = 'Add New Consultant Doctor (F2)';
      document.getElementById('sub_origVal').value = '';
      document.getElementById('sub_val').value = '';
      document.getElementById('sub_spec').value = '';
      document.getElementById('sub_fee').value = '300';
    }
    document.getElementById('subMasterModal').style.display = 'flex';
    setTimeout(() => document.getElementById('sub_val').focus(), 50);
  }
  function closeSubMaster() { document.getElementById('subMasterModal').style.display = 'none'; }
  function saveSubMasterRecord() {
    const orig = document.getElementById('sub_origVal').value;
    const name = document.getElementById('sub_val').value.trim();
    const spec = document.getElementById('sub_spec').value.trim();
    const fee = parseFloat(document.getElementById('sub_fee').value) || 300;
    if (!name) return;
    if (orig) {
      const idx = doctorsDB.findIndex(x => x.name === orig);
      if (idx > -1) doctorsDB[idx] = { name, spec, fee };
    } else {
      doctorsDB.push({ name, spec, fee });
    }
    syncStorage(true);
    populateDoctorsAndBeds();
    document.getElementById('docDoctor').value = name;
    closeSubMaster();
  }

  /* ================= LEDGER, VOUCHERS & ALL DEMAND REPORTS ================= */
  function initLedgerScreen() {
    const sel = document.getElementById('selLedgerParty');
    sel.innerHTML = ledgersDB.map(l => `<option value="${l.name}">${l.name} (${l.group})</option>`).join('');
    if (!document.getElementById('ledgerFromDate').value) document.getElementById('ledgerFromDate').value = '2026-04-01';
    if (!document.getElementById('ledgerToDate').value) document.getElementById('ledgerToDate').value = new Date().toISOString().split('T')[0];
    renderPartyLedger();
  }

  function renderPartyLedger() {
    const party = document.getElementById('selLedgerParty').value;
    const body = document.getElementById('ledgerTableBody');
    let bal = 0;
    const rows = hospitalTxnsDB.filter(t => t.patientName === party || t.drLedger === party || t.crLedger === party);
    if (!rows.length) {
      const l = ledgersDB.find(x => x.name === party);
      const net = l ? (l.dr - l.cr) : 0;
      body.innerHTML = `<tr><td>-</td><td>Summary</td><td>Current Account Balance</td><td class="num">${net>0?formatMoney(net):'-'}</td><td class="num">${net<0?formatMoney(Math.abs(net)):'-'}</td><td class="num"><strong>${formatMoney(Math.abs(net))} ${net>=0?'Dr':'Cr'}</strong></td></tr>`;
      return;
    }
    body.innerHTML = rows.map(t => {
      const dr = (t.type === 'OPD' || t.type === 'IPD' || t.drLedger === party) ? (t.grandTotal || t.amount || 0) : 0;
      const cr = (t.crLedger === party || (t.payMode !== 'Credit' && t.patientName === party)) ? (t.grandTotal || t.amount || 0) : 0;
      bal += (dr - cr);
      return `<tr><td>${t.date}</td><td>${t.type}</td><td>${t.billNo || t.narration}</td><td class="num">${dr?formatMoney(dr):'-'}</td><td class="num">${cr?formatMoney(cr):'-'}</td><td class="num"><strong>${formatMoney(Math.abs(bal))} ${bal>=0?'Dr':'Cr'}</strong></td></tr>`;
    }).join('');
  }

  function openVoucher(type, prefillParty = '', prefillAmt = 0) {
    activeVchType = type;
    document.getElementById('accVchType').value = type;
    changeVoucherType(type);
    if (prefillParty) document.getElementById('accCrLedger').value = prefillParty;
    if (prefillAmt > 0) document.getElementById('accAmount').value = prefillAmt.toFixed(2);
    showScreen('voucher');
  }

  function changeVoucherType(type) {
    activeVchType = type;
    const opts = ledgersDB.map(l => `<option value="${l.name}">${l.name} (${l.group})</option>`).join('');
    document.getElementById('accDrLedger').innerHTML = opts;
    document.getElementById('accCrLedger').innerHTML = opts;
    if (type === 'Receipt') document.getElementById('accDrLedger').value = 'Cash in Hand';
    if (type === 'Payment') document.getElementById('accCrLedger').value = 'Cash in Hand';
  }

  function saveTallyVoucher() {
    const date = document.getElementById('accVchDate').value;
    const dr = document.getElementById('accDrLedger').value;
    const cr = document.getElementById('accCrLedger').value;
    const amt = parseFloat(document.getElementById('accAmount').value) || 0;
    const nar = document.getElementById('accNarration').value.trim() || `${activeVchType} Entry`;
    if (amt <= 0) { alert('Valid amount enter karein!'); return; }

    postLedger(dr, amt, 'Dr');
    postLedger(cr, amt, 'Cr');
    hospitalTxnsDB.push({ billNo: 'VCH-' + Math.floor(1000 + Math.random() * 9000), date, type: activeVchType, drLedger: dr, crLedger: cr, patientName: `${dr} -> ${cr}`, narration: nar, grandTotal: amt, payMode: 'Voucher' });
    syncStorage(true);
    alert('✅ Voucher successfully posted!');
    showScreen('dash');
  }

  function openReports(type) {
    activeReportType = type || 'daily';
    showScreen('reports');
    if (!document.getElementById('repFromDate').value) document.getElementById('repFromDate').value = '2026-04-01';
    if (!document.getElementById('repToDate').value) document.getElementById('repToDate').value = new Date().toISOString().split('T')[0];

    document.querySelectorAll('#repTabBar .rep-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.rep === activeReportType);
    });
    renderActiveReport();
  }

  function renderActiveReport() {
    const type = activeReportType;
    const from = document.getElementById('repFromDate').value;
    const to = document.getElementById('repToDate').value;
    const title = document.getElementById('repTitle');
    const box = document.getElementById('repContainer');

    const filteredTxns = hospitalTxnsDB.filter(t => {
      if (from && t.date < from) return false;
      if (to && t.date > to) return false;
      return true;
    });

    if (type === 'daily') {
      title.textContent = '📑 Daily OPD / IPD Collection & Mode-Wise Register';
      const bills = filteredTxns.filter(t => t.type === 'OPD' || t.type === 'IPD');
      let tot = 0, cash = 0, upi = 0, credit = 0;
      bills.forEach(b => {
        tot += b.grandTotal;
        if (b.payMode === 'Cash') cash += b.grandTotal;
        else if (b.payMode === 'UPI / Card') upi += b.grandTotal;
        else credit += b.grandTotal;
      });
      box.innerHTML = `
        <div style="padding:8px 12px; background:#eff6ff; font-weight:bold; display:flex; gap:18px; flex-wrap:wrap; border-bottom:1px solid #cbd5e1;">
          <span>Total Bills: ${bills.length}</span>
          <span style="color:#15803d;">Cash: ${formatMoney(cash)}</span>
          <span style="color:#1d4ed8;">UPI/Card: ${formatMoney(upi)}</span>
          <span style="color:#b91c1c;">Credit/TPA: ${formatMoney(credit)}</span>
          <span>Grand Total: ${formatMoney(tot)}</span>
        </div>
        <table>
          <thead><tr><th>Date</th><th>Bill No</th><th>Type</th><th>UHID &amp; Patient</th><th>Doctor</th><th>Mode</th><th class="num">Amount (₹)</th></tr></thead>
          <tbody>
            ${bills.length ? bills.map(b => `<tr><td>${b.date}</td><td><strong>${b.billNo}</strong></td><td>${b.type}</td><td>${b.patientName} (${b.uhid})</td><td>${b.doctor}</td><td>${b.payMode}</td><td class="num"><strong>${formatMoney(b.grandTotal)}</strong></td></tr>`).join('') : `<tr><td colspan="7" style="text-align:center; padding:12px;">Selected dates me koi bill nahi mila.</td></tr>`}
          </tbody>
        </table>`;
    } else if (type === 'dept') {
      title.textContent = '🏥 Department-Wise Revenue & Investigation Summary';
      const deptMap = {};
      filteredTxns.forEach(t => {
        if (t.type !== 'OPD' && t.type !== 'IPD') return;
        (t.items || []).forEach(i => {
          const d = i.dept || 'General';
          if (!deptMap[d]) deptMap[d] = { count: 0, amt: 0 };
          deptMap[d].count += (Number(i.qty) || 1);
          deptMap[d].amt += (Number(i.amount) || 0);
        });
      });
      const keys = Object.keys(deptMap);
      const grand = keys.reduce((s, k) => s + deptMap[k].amt, 0);
      box.innerHTML = `<table><thead><tr><th>Hospital Department</th><th class="num">Total Tests / Days / Visits</th><th class="num">Total Revenue (₹)</th><th class="num">Share %</th></tr></thead><tbody>
        ${keys.length ? keys.map(k => `<tr><td><strong>${k}</strong></td><td class="num">${deptMap[k].count}</td><td class="num"><strong>${formatMoney(deptMap[k].amt)}</strong></td><td class="num">${grand ? ((deptMap[k].amt/grand)*100).toFixed(1) : '0.0'}%</td></tr>`).join('') : `<tr><td colspan="4" style="text-align:center; padding:12px;">Koi department record nahi mila.</td></tr>`}
        <tr style="background:#ecfdf5; font-weight:bold;"><td>TOTAL REVENUE</td><td class="num">-</td><td class="num">${formatMoney(grand)}</td><td class="num">100%</td></tr>
      </tbody></table>`;
    } else if (type === 'doctor') {
      title.textContent = '👨‍⚕️ Consultant Doctor Wise Revenue & Share';
      const docMap = {};
      doctorsDB.forEach(d => docMap[d.name] = { bills: 0, billed: 0, share: 0 });
      filteredTxns.forEach(t => {
        if (t.doctor && (t.type === 'OPD' || t.type === 'IPD')) {
          if (!docMap[t.doctor]) docMap[t.doctor] = { bills: 0, billed: 0, share: 0 };
          docMap[t.doctor].bills += 1;
          docMap[t.doctor].billed += t.grandTotal;
          (t.items || []).forEach(i => { docMap[t.doctor].share += (i.amount * (i.docShare || 0) / 100); });
        }
      });
      box.innerHTML = `<table><thead><tr><th>Consultant Doctor</th><th class="num">Total Patients</th><th class="num">Total Billed (₹)</th><th class="num">Doctor Share Payable (₹)</th></tr></thead><tbody>
        ${Object.keys(docMap).map(k => `<tr><td><strong>${k}</strong></td><td class="num">${docMap[k].bills}</td><td class="num">${formatMoney(docMap[k].billed)}</td><td class="num" style="color:#16845b; font-weight:bold;">${formatMoney(docMap[k].share)}</td></tr>`).join('')}
      </tbody></table>`;
    } else if (type === 'dues') {
      title.textContent = '⚠️ Patient / TPA Pending Dues (Outstanding Report)';
      const debtors = ledgersDB.filter(l => l.group === 'Sundry Debtors' && ((l.dr || 0) - (l.cr || 0)) > 0.01);
      const totDue = debtors.reduce((s, d) => s + ((d.dr || 0) - (d.cr || 0)), 0);
      box.innerHTML = `<table><thead><tr><th>Patient / TPA Account</th><th>Group</th><th class="num">Total Billed (Dr)</th><th class="num">Total Paid (Cr)</th><th class="num">Pending Due (₹)</th><th>Action</th></tr></thead><tbody>
        ${debtors.length ? debtors.map(d => {
          const due = (d.dr || 0) - (d.cr || 0);
          return `<tr><td><strong>${d.name}</strong></td><td>${d.group}</td><td class="num">${formatMoney(d.dr)}</td><td class="num">${formatMoney(d.cr)}</td><td class="num" style="color:#c43d46; font-weight:bold;">${formatMoney(due)}</td><td><button class="btn-grid-action btn-grid-edit" onclick="openVoucher('Receipt', '${d.name}', ${due})">💰 Receive Due</button></td></tr>`;
        }).join('') : `<tr><td colspan="6" style="text-align:center; padding:14px; color:#15803d;">🎉 Koi pending due balance nahi hai!</td></tr>`}
        <tr style="background:#fef2f2; font-weight:bold; color:#991b1b;"><td colspan="4">TOTAL OUTSTANDING RECEIVABLES</td><td class="num">${formatMoney(totDue)}</td><td></td></tr>
      </tbody></table>`;
    } else if (type === 'census') {
      title.textContent = '🛏️ IPD Ward Occupancy & Active Admission Census';
      box.innerHTML = `<table><thead><tr><th>Bed ID</th><th>Ward Category</th><th class="num">Per Day Rate</th><th>Status</th><th>UHID</th><th>Admitted Patient</th><th>Admission Date</th></tr></thead><tbody>
        ${bedsDB.map(b => `<tr><td><strong>${b.id}</strong></td><td>${b.ward}</td><td class="num">₹${b.rate}</td><td><span class="bed-badge ${b.status==='Occupied'?'occupied':'vacant'}">${b.status}</span></td><td>${b.uhid || '-'}</td><td><strong>${b.patient || '-'}</strong></td><td>${b.admDate || '-'}</td></tr>`).join('')}
      </tbody></table>`;
    } else if (type === 'tb') {
      title.textContent = '⚖️ Hospital Trial Balance';
      let totDr = 0, totCr = 0;
      const rows = ledgersDB.map(l => {
        const net = (l.dr || 0) - (l.cr || 0);
        const d = net > 0 ? net : 0;
        const c = net < 0 ? Math.abs(net) : 0;
        totDr += d; totCr += c;
        return `<tr><td><strong>${l.name}</strong></td><td>${l.group}</td><td class="num">${d ? formatMoney(d) : '-'}</td><td class="num">${c ? formatMoney(c) : '-'}</td></tr>`;
      }).join('');
      box.innerHTML = `<table><thead><tr><th>Ledger Account</th><th>Group</th><th class="num">Debit (Dr)</th><th class="num">Credit (Cr)</th></tr></thead><tbody>${rows}<tr style="background:#f1f5f9; font-weight:bold;"><td colspan="2">TOTAL</td><td class="num">${formatMoney(totDr)}</td><td class="num">${formatMoney(totCr)}</td></tr></tbody></table>`;
    } else if (type === 'pl') {
      title.textContent = '📈 Hospital Income & Expenditure (P&L)';
      const opd = filteredTxns.filter(t => t.type === 'OPD').reduce((s, t) => s + t.grandTotal, 0);
      const ipd = filteredTxns.filter(t => t.type === 'IPD').reduce((s, t) => s + t.grandTotal, 0);
      const exp = filteredTxns.filter(t => t.type === 'Payment').reduce((s, t) => s + t.grandTotal, 0);
      box.innerHTML = `<table><thead><tr><th>Revenue / Expense Head</th><th class="num">Amount (₹)</th></tr></thead><tbody>
        <tr><td>OPD Consultation &amp; Diagnostics Revenue</td><td class="num"><strong>${formatMoney(opd)}</strong></td></tr>
        <tr><td>IPD Ward, Surgery &amp; Indoor Billing Revenue</td><td class="num"><strong>${formatMoney(ipd)}</strong></td></tr>
        <tr><td style="color:#b91c1c;">Less: Hospital Expenses &amp; Doctor Payouts (Payments)</td><td class="num" style="color:#b91c1c;">- ${formatMoney(exp)}</td></tr>
        <tr style="background:#ecfdf5; font-weight:bold; color:#15803d;"><td>NET HOSPITAL SURPLUS / PROFIT</td><td class="num">${formatMoney((opd + ipd) - exp)}</td></tr>
      </tbody></table>`;
    }
  }

  /* ================= PRINT ENGINE (7 HOSPITAL FORMATS INCLUDING GATE PASS) ================= */
  function openPrintPreview(useSnapshot) {
    let data = useSnapshot && lastSavedBillSnapshot ? lastSavedBillSnapshot : {
      billNo: document.getElementById('displayInvNo').value,
      date: document.getElementById('docDate').value,
      disDate: document.getElementById('docDisDate').value || document.getElementById('docDate').value,
      type: activeBillType,
      ipdStatus: document.getElementById('docIpdStatus') ? document.getElementById('docIpdStatus').value : 'OPD',
      gatePassNo: 'GP-' + (document.getElementById('displayInvNo').value || '').replace(/[^0-9]/g, ''),
      uhid: (patientsDB.find(p => p.name === document.getElementById('partyName').value) || {}).uhid || 'WALK-IN',
      patientName: document.getElementById('partyName').value || 'Walk-in Patient',
      mobile: document.getElementById('partyMobile').value || '-',
      ageSex: (patientsDB.find(p => p.name === document.getElementById('partyName').value) ? `${patientsDB.find(p => p.name === document.getElementById('partyName').value).age}Y/${patientsDB.find(p => p.name === document.getElementById('partyName').value).gender}` : '-'),
      guardian: (patientsDB.find(p => p.name === document.getElementById('partyName').value) || {}).guardian || '-',
      address: (patientsDB.find(p => p.name === document.getElementById('partyName').value) || {}).address || '-',
      doctor: document.getElementById('docDoctor').value,
      bed: document.getElementById('docBed').value || 'OPD',
      payMode: document.getElementById('docPayMode').value,
      diagnosis: document.getElementById('docDiagnosis').value,
      vitals: document.getElementById('docVitals').value,
      advice: document.getElementById('docAdvice').value,
      items: JSON.parse(JSON.stringify(activeBillRows)),
      gross: parseFloat(document.getElementById('subTaxable').value) || 0,
      disc: parseFloat(document.getElementById('billDiscount').value) || 0,
      advancePaid: parseFloat(document.getElementById('advancePaid').value) || 0,
      grandTotal: Math.max(0, (parseFloat(document.getElementById('subTaxable').value) || 0) - (parseFloat(document.getElementById('billDiscount').value) || 0)),
      netBalance: parseFloat(document.getElementById('grandTotal').value) || 0
    };
    if (!data.items || !data.items.length) { alert('Print karne ke liye pehle item/service add karein!'); return; }
    window._activePrintData = data;
    const fmt = document.getElementById('salePrintFormatSelect').value;
    document.getElementById('modalFormatSwitcher').value = fmt;
    renderSelectedPrintFormat(fmt);
    document.getElementById('printPreviewModal').style.display = 'flex';
  }

  function reprintTxnByBillNo(billNo, forcedFmt = '') {
    const t = hospitalTxnsDB.find(x => x.billNo === billNo);
    if (!t || !t.items) return;
    window._activePrintData = t;
    const fmt = forcedFmt || (t.type === 'IPD' ? '2' : '1');
    document.getElementById('modalFormatSwitcher').value = fmt;
    renderSelectedPrintFormat(fmt);
    document.getElementById('printPreviewModal').style.display = 'flex';
  }

  function closePrintPreview() { document.getElementById('printPreviewModal').style.display = 'none'; }

  function renderSelectedPrintFormat(fmt) {
    const d = window._activePrintData;
    const h = hospitalDetailsDB;
    const dt = d.date ? d.date.split('-').reverse().join('/') : '-';
    const disDt = d.disDate ? d.disDate.split('-').reverse().join('/') : dt;
    const box = document.getElementById('printSheetContainer');
    const dueAmt = (d.payMode === 'Credit') ? (d.netBalance ?? d.grandTotal) : 0;

    if (fmt === '1') {
      // 1. OPD Prescription + Receipt
      box.innerHTML = `
        <div class="pf-a4" style="border:2px solid #174a7e;">
          <div style="background:#eaf3ff; padding:10px; border-bottom:2px solid #174a7e; display:flex; justify-content:space-between;">
            <div><strong style="font-size:20px; color:#102f66;">🏥 ${h.name}</strong><br>${h.address} | Mob: ${h.mobile}<br><small>Reg No: ${h.regNo}</small></div>
            <div style="text-align:right;"><strong>OPD PRESCRIPTION &amp; RECEIPT</strong><br>Bill No: <strong>${d.billNo}</strong><br>Date: ${dt}</div>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; padding:8px; background:#f8fafc; border-bottom:1px solid #cbd5e1;">
            <div><strong>UHID:</strong> ${d.uhid} | <strong>Patient:</strong> ${d.patientName}<br><strong>Age/Sex:</strong> ${d.ageSex} | <strong>Mobile:</strong> ${d.mobile}</div>
            <div style="text-align:right;"><strong>Consultant:</strong> ${d.doctor}<br><strong>Vitals:</strong> ${d.vitals || 'BP: ___/___ | Temp: ___°F'}</div>
          </div>
          <div style="min-height:110mm; padding:12px; border-bottom:1px dashed #64748b;">
            <div style="font-size:18px; font-weight:bold; color:#174a7e;">℞ Clinical Notes &amp; Prescription:</div>
            <div style="margin-top:6px;"><strong>Diagnosis / Complaint:</strong> ${d.diagnosis || '_________________________________________'}</div>
            ${d.advice ? `<div style="margin-top:10px;"><strong>Advice:</strong> ${d.advice}</div>` : ''}
          </div>
          <div style="padding:8px;">
            <strong>Billing Summary (${d.payMode}):</strong>
            <table class="pf-table">
              <thead><tr><th>#</th><th>Service / Investigation</th><th>Department</th><th class="num">Qty</th><th class="num">Rate</th><th class="num">Amount</th></tr></thead>
              <tbody>
                ${d.items.map((r, i) => `<tr><td>${i+1}</td><td>${r.service}</td><td>${r.dept}</td><td class="num">${r.qty}</td><td class="num">₹${r.rate.toFixed(2)}</td><td class="num"><strong>₹${r.amount.toFixed(2)}</strong></td></tr>`).join('')}
              </tbody>
            </table>
            <div style="text-align:right; margin-top:8px; font-size:14px;">
              Discount: -₹${(d.disc||0).toFixed(2)} | <strong>NET PAID: ₹${d.grandTotal.toFixed(2)}</strong>
            </div>
          </div>
        </div>`;
    } else if (fmt === '2' || fmt === '4') {
      // 2. IPD Detailed Bill OR 4. Discharge Summary + Bill
      box.innerHTML = `
        <div class="pf-a4" style="border:2px solid #000;">
          <div style="text-align:center; border-bottom:2px solid #000; padding-bottom:6px;">
            <div style="font-size:21px; font-weight:800;">${h.name}</div>
            <div>${h.address} | Helpline: ${h.mobile} | Reg: ${h.regNo}</div>
            <div style="font-weight:bold; margin-top:4px; font-size:14px; background:#f1f5f9; padding:3px;">${fmt==='4' ? 'IPD DISCHARGE SUMMARY & FINAL HOSPITAL BILL' : 'IN-PATIENT (IPD) DETAILED HOSPITAL BILL'}</div>
          </div>
          <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid #000;">
            <div><strong>Patient Name:</strong> ${d.patientName} (${d.uhid})<br><strong>Age/Gender:</strong> ${d.ageSex} | <strong>Mob:</strong> ${d.mobile}<br><strong>Address:</strong> ${d.address || '-'}<br><strong>Diagnosis:</strong> ${d.diagnosis || '-'}</div>
            <div style="text-align:right;"><strong>IPD Bill No:</strong> ${d.billNo}<br><strong>Adm Date:</strong> ${dt} | <strong>Dis Date:</strong> ${disDt}<br><strong>Ward / Bed:</strong> ${d.bed || 'General'}<br><strong>Consultant:</strong> ${d.doctor}</div>
          </div>
          ${fmt === '4' ? `<div style="padding:8px; border:1px solid #94a3b8; margin-top:8px; background:#f8fafc;"><strong>Clinical Course &amp; Discharge Advice:</strong><br>${d.advice || 'Continue prescribed medications. Follow up in OPD after 5 days or earlier in case of emergency.'}</div>` : ''}
          <table class="pf-table">
            <thead><tr><th>Sn</th><th>Hospital Service / Room / Investigation</th><th>Department</th><th class="num">Qty/Days</th><th class="num">Rate (₹)</th><th class="num">Net Amt (₹)</th></tr></thead>
            <tbody>
              ${d.items.map((r, i) => `<tr><td>${i+1}</td><td>${r.service}</td><td>${r.dept}</td><td class="num">${r.qty}</td><td class="num">${r.rate.toFixed(2)}</td><td class="num"><strong>${r.amount.toFixed(2)}</strong></td></tr>`).join('')}
            </tbody>
          </table>
          <div style="text-align:right; margin-top:12px; font-size:13.5px;">
            <div>Gross Hospital Charges: ₹${(d.gross||d.grandTotal).toFixed(2)}</div>
            <div>Concession / Discount: -₹${(d.disc||0).toFixed(2)}</div>
            <div>Advance / Deposit Adjusted: -₹${(d.advancePaid||0).toFixed(2)}</div>
            <div style="font-size:16px; font-weight:800; border-top:1.5px solid #000; padding-top:5px; margin-top:5px;">NET BALANCE (${d.payMode}): ₹${(d.netBalance ?? d.grandTotal).toFixed(2)}</div>
            <div style="margin-top:32px; display:flex; justify-content:space-between;">
              <span>Patient / Attendant Signature</span>
              <span>Authorized Billing Signatory</span>
            </div>
          </div>
        </div>`;
    } else if (fmt === '3') {
      // 3. IPD Admission & Consent Form
      box.innerHTML = `
        <div class="pf-a4" style="border:2px solid #174a7e;">
          <div style="text-align:center; border-bottom:2px solid #174a7e; padding-bottom:6px;">
            <strong style="font-size:20px;">${h.name}</strong><br>${h.address} | Mob: ${h.mobile} | Reg: ${h.regNo}
            <div style="font-size:15px; font-weight:bold; margin-top:4px; color:#174a7e;">IPD ADMISSION SLIP &amp; GENERAL CONSENT FORM</div>
          </div>
          <table class="pf-table" style="margin-top:10px;">
            <tr><td><strong>UHID No:</strong> ${d.uhid}</td><td><strong>IPD Reg No:</strong> ${d.billNo}</td></tr>
            <tr><td><strong>Patient Name:</strong> ${d.patientName}</td><td><strong>Age / Sex:</strong> ${d.ageSex}</td></tr>
            <tr><td><strong>Guardian:</strong> ${d.guardian || '-'}</td><td><strong>Mobile:</strong> ${d.mobile}</td></tr>
            <tr><td><strong>Admission Date:</strong> ${dt}</td><td><strong>Allotted Bed/Ward:</strong> ${d.bed || 'General Ward'}</td></tr>
            <tr><td colspan="2"><strong>Admitting Consultant:</strong> ${d.doctor}</td></tr>
            <tr><td colspan="2"><strong>Provisional Diagnosis:</strong> ${d.diagnosis || '-'}</td></tr>
          </table>
          <div style="margin-top:14px; padding:10px; border:1px solid #cbd5e1; line-height:1.6;">
            <strong>INFORMED GENERAL CONSENT:</strong><br>
            I hereby give my voluntary consent for admission, diagnostic investigations, pathology tests, nursing care, and medical/surgical treatment of patient <strong>${d.patientName}</strong> under the supervision of <strong>${d.doctor}</strong> and hospital team. I agree to abide by hospital rules and clear all IPD bills at the time of discharge.
          </div>
          <div style="margin-top:55px; display:flex; justify-content:space-between; font-weight:bold;">
            <span>Signature of Patient / Attendant</span>
            <span>Admission Desk / RMO Signature</span>
          </div>
        </div>`;
    } else if (fmt === '5') {
      // 5. HOSPITAL GATE PASS (DISCHARGE & SECURITY CLEARANCE SLIP)
      const isClear = dueAmt <= 0;
      const gpNo = d.gatePassNo || ('GP-' + (d.billNo || '').replace(/[^0-9]/g, ''));
      box.innerHTML = `
        <div class="pf-a5" style="border:2.5px solid #0f3e6d; padding:12mm; position:relative;">
          <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #0f3e6d; padding-bottom:6px;">
            <div>
              <strong style="font-size:19px; color:#0f3e6d;">🏥 ${h.name}</strong><br>
              <small>${h.address} | Mob: ${h.mobile} | Reg: ${h.regNo}</small>
            </div>
            <div style="text-align:right;">
              <div style="background:#0f3e6d; color:#fff; padding:4px 10px; font-weight:800; font-size:13px; border-radius:4px;">HOSPITAL GATE PASS</div>
              <div style="margin-top:3px;">Pass No: <strong>${gpNo}</strong></div>
            </div>
          </div>

          <table class="pf-table" style="margin-top:10px;">
            <tr>
              <td><strong>Patient Name:</strong> ${d.patientName}</td>
              <td><strong>UHID:</strong> ${d.uhid}</td>
            </tr>
            <tr>
              <td><strong>Age / Gender:</strong> ${d.ageSex}</td>
              <td><strong>Mobile No:</strong> ${d.mobile}</td>
            </tr>
            <tr>
              <td><strong>Bill / Reg No:</strong> ${d.billNo}</td>
              <td><strong>Ward / Bed Vacated:</strong> ${d.bed || 'OPD / Daycare'}</td>
            </tr>
            <tr>
              <td><strong>Admission Date:</strong> ${dt}</td>
              <td><strong>Discharge Date:</strong> ${disDt}</td>
            </tr>
            <tr>
              <td colspan="2"><strong>Treating Consultant:</strong> ${d.doctor}</td>
            </tr>
          </table>

          <div style="margin-top:12px; padding:10px; border:2px dashed ${isClear ? '#15803d' : '#dc2626'}; background:${isClear ? '#f0fdf4' : '#fef2f2'}; display:flex; justify-content:space-between; align-items:center;">
            <div>
              <div style="font-size:11px; font-weight:bold; color:#475569;">ACCOUNT &amp; BILLING CLEARANCE STATUS</div>
              <div style="font-size:16px; font-weight:900; color:${isClear ? '#15803d' : '#dc2626'};">
                ${isClear ? '✅ BILL CLEARED — PERMITTED TO EXIT' : `⚠️ PENDING DUE: ₹${dueAmt.toFixed(2)} — HOLD AT GATE`}
              </div>
            </div>
            <div style="text-align:right; font-size:12px;">
              Total Bill: <strong>₹${d.grandTotal.toFixed(2)}</strong><br>
              Mode: <strong>${d.payMode}</strong>
            </div>
          </div>

          <div style="margin-top:38px; display:flex; justify-content:space-between; font-weight:bold; font-size:11.5px;">
            <span>Ward Nursing In-Charge</span>
            <span>Billing &amp; Accounts Seal</span>
            <span>Main Gate Security Guard</span>
          </div>
        </div>`;
    } else if (fmt === '6') {
      // 6. A5 Compact Receipt
      box.innerHTML = `
        <div class="pf-a5" style="border:1.5px solid #000;">
          <div style="display:flex; justify-content:space-between; border-bottom:1px solid #000; padding-bottom:4px;">
            <div><strong style="font-size:16px;">${h.name}</strong><br><small>${h.address} | Mob: ${h.mobile}</small></div>
            <div style="text-align:right;"><strong>HOSPITAL RECEIPT</strong><br>No: <b>${d.billNo}</b> | Dt: ${dt}</div>
          </div>
          <div style="padding:4px 0; border-bottom:1px solid #000;"><strong>Patient:</strong> ${d.patientName} (${d.uhid}) | <strong>Doctor:</strong> ${d.doctor}</div>
          <table class="pf-table">
            <thead><tr><th>#</th><th>Service Description</th><th class="num">Qty</th><th class="num">Rate</th><th class="num">Amount</th></tr></thead>
            <tbody>${d.items.map((r, i) => `<tr><td>${i+1}</td><td>${r.service}</td><td class="num">${r.qty}</td><td class="num">${r.rate.toFixed(2)}</td><td class="num">${r.amount.toFixed(2)}</td></tr>`).join('')}</tbody>
          </table>
          <div style="text-align:right; margin-top:6px; font-size:14px; font-weight:bold;">NET PAYABLE (${d.payMode}): ₹${(d.netBalance ?? d.grandTotal).toFixed(2)}</div>
        </div>`;
    } else {
      // 7. 80mm Thermal Slip
      box.innerHTML = `
        <div class="pf-80mm">
          <div style="text-align:center; border-bottom:1px dashed #000; padding-bottom:4px;">
            <strong style="font-size:14px;">${h.name}</strong><br>${h.address}<br>Mob: ${h.mobile}
          </div>
          <div style="padding:4px 0; border-bottom:1px dashed #000;">
            Bill: <b>${d.billNo}</b> | Dt: ${dt}<br>Patient: ${d.patientName}<br>Doctor: ${d.doctor}
          </div>
          <table style="width:100%; border-collapse:collapse; margin-top:4px;">
            <thead><tr style="border-bottom:1px dashed #000;"><th align="left">Service</th><th align="right">Qty</th><th align="right">Amt</th></tr></thead>
            <tbody>${d.items.map(r => `<tr><td>${r.service}</td><td align="right">${r.qty}</td><td align="right">${r.amount.toFixed(2)}</td></tr>`).join('')}</tbody>
          </table>
          <div style="border-top:1px dashed #000; margin-top:5px; padding-top:4px; text-align:right;">
            <strong>NET PAID (${d.payMode}): ₹${(d.netBalance ?? d.grandTotal).toFixed(2)}</strong>
          </div>
          <div style="text-align:center; margin-top:6px;">*** GET WELL SOON ***</div>
        </div>`;
    }
  }

  /* ================= SETTINGS, RESET & ENTER/ESC KEYBOARD NAVIGATION ================= */
  function openHospitalSettingsModal() {
    document.getElementById('hs_name').value = hospitalDetailsDB.name;
    document.getElementById('hs_address').value = hospitalDetailsDB.address;
    document.getElementById('hs_mobile').value = hospitalDetailsDB.mobile;
    document.getElementById('hs_reg').value = hospitalDetailsDB.regNo;
    document.getElementById('hospitalSettingsModal').style.display = 'flex';
  }
  function closeHospitalSettingsModal() { document.getElementById('hospitalSettingsModal').style.display = 'none'; }
  function saveHospitalSettings() {
    hospitalDetailsDB = {
      name: document.getElementById('hs_name').value.trim() || 'DHRUVA HOSPITAL',
      address: document.getElementById('hs_address').value.trim(),
      mobile: document.getElementById('hs_mobile').value.trim(),
      regNo: document.getElementById('hs_reg').value.trim()
    };
    syncStorage(true);
    closeHospitalSettingsModal();
  }

  function openResetModal() { document.getElementById('resetModal').style.display = 'flex'; document.getElementById('confirmText').value = ''; }
  function closeResetModal() { document.getElementById('resetModal').style.display = 'none'; }
  function executePurge() {
    if (document.getElementById('confirmText').value.trim() !== 'RESET') { alert('RESET type karein!'); return; }
    const mode = document.querySelector('input[name="resetMode"]:checked').value;
    if (mode === 'transactions') {
      hospitalTxnsDB = [];
      bedsDB.forEach(b => { b.status = 'Vacant'; b.patient = ''; b.uhid = ''; b.admDate = ''; b.billNo = ''; });
      ledgersDB.forEach(l => { l.dr = 0; l.cr = 0; });
      syncStorage(true);
      closeResetModal();
      showScreen('dash');
    } else {
      localStorage.clear();
      location.reload();
    }
  }

  function manualSyncFromSheet() { loadHMSFromGoogleSheet(true); }

  function isFieldVisible(el) {
    return el && !el.disabled && !el.readOnly && !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
  }

  function moveGroupFocus(selector, currentEl, dir) {
    const list = Array.from(document.querySelectorAll(selector)).filter(isFieldVisible);
    const idx = list.indexOf(currentEl);
    if (idx === -1) return false;
    const next = list[idx + dir];
    if (next) {
      next.focus();
      if (next.select) next.select();
      return true;
    }
    return false;
  }

  document.addEventListener('click', function(e) {
    if (!e.target.closest('#partyName') && !e.target.closest('#partySearchPopup')) {
      document.getElementById('partySearchPopup').style.display = 'none';
    }
    if (!e.target.closest('#entryItem') && !e.target.closest('#searchPopup')) {
      document.getElementById('searchPopup').style.display = 'none';
    }
  });

  document.addEventListener('keydown', function(e) {
    const active = document.activeElement;

    // Modals Enter/Esc navigation
    const modals = [
      { id: 'patientMasterModal', nav: '#patientMasterModal .pm-nav', close: closePatientModal },
      { id: 'serviceMasterModal', nav: '#serviceMasterModal .sm-nav', close: closeServiceModal },
      { id: 'subMasterModal', nav: '#subMasterModal .sub-nav', close: closeSubMaster },
      { id: 'printPreviewModal', nav: null, close: closePrintPreview },
      { id: 'hospitalSettingsModal', nav: null, close: closeHospitalSettingsModal },
      { id: 'resetModal', nav: null, close: closeResetModal }
    ];
    for (const m of modals) {
      const el = document.getElementById(m.id);
      if (el && el.style.display === 'flex') {
        if (e.key === 'Enter' && m.nav && active && active.tagName !== 'BUTTON') {
          e.preventDefault();
          moveGroupFocus(m.nav, active, 1);
          return;
        }
        if (e.key === 'Escape') {
          e.preventDefault();
          if (!m.nav || !moveGroupFocus(m.nav, active, -1)) m.close();
          return;
        }
        return;
      }
    }

    if (e.key === 'F8') { e.preventDefault(); openBilling('OPD'); return; }
    if (e.key === 'F9') { e.preventDefault(); openBilling('IPD'); return; }
    if (e.key === 'F4') { e.preventDefault(); openServiceRegisterScreen(); return; }
    if (e.key === 'F5') { e.preventDefault(); openVoucher('Payment'); return; }
    if (e.key === 'F6') { e.preventDefault(); openVoucher('Receipt'); return; }

    if (e.key === 'F2') {
      e.preventDefault();
      if (active && active.id === 'entryItem') openServiceModal(false, active.value.trim());
      else if (active && active.id === 'docDoctor') openSubMaster('doctor', false);
      else openPatientModal(false, (active && active.id === 'partyName') ? active.value.trim() : '');
      return;
    }

    if (e.key === 'F3') {
      e.preventDefault();
      if (active && active.id === 'entryItem') openServiceModal(true, active.value.trim());
      else if (active && active.id === 'docDoctor') openSubMaster('doctor', true);
      else openPatientModal(true, document.getElementById('partyName').value.trim());
      return;
    }

    if (e.key === 'End' && currentActiveScreen === 'billing') {
      e.preventDefault();
      const bd = document.getElementById('billDiscount');
      bd.focus(); bd.select();
      return;
    }

    if (currentActiveScreen === 'billing') {
      const navInputs = Array.from(document.querySelectorAll('#screenBilling .step-nav'))
        .filter(isFieldVisible)
        .sort((a, b) => parseFloat(a.dataset.step) - parseFloat(b.dataset.step));

      if (e.key === 'Enter' && active && active.classList.contains('step-nav')) {
        if (active.id === 'partyName' && document.getElementById('partySearchPopup').style.display === 'block') return;
        if (active.id === 'entryItem' && document.getElementById('searchPopup').style.display === 'block') return;
        if (active.id === 'btnSaveBill') return;
        if (active.id === 'entryDisc' || active.id === 'btnAddRow') { e.preventDefault(); addServiceToGrid(); return; }

        const idx = navInputs.indexOf(active);
        if (idx > -1 && idx < navInputs.length - 1) {
          e.preventDefault();
          navInputs[idx + 1].focus();
          if (navInputs[idx + 1].select) navInputs[idx + 1].select();
        }
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        if (document.getElementById('partySearchPopup').style.display === 'block') { document.getElementById('partySearchPopup').style.display = 'none'; return; }
        if (document.getElementById('searchPopup').style.display === 'block') { document.getElementById('searchPopup').style.display = 'none'; return; }
        const idx = navInputs.indexOf(active);
        if (idx > 0) {
          navInputs[idx - 1].focus();
          if (navInputs[idx - 1].select) navInputs[idx - 1].select();
        } else {
          showScreen('dash');
        }
        return;
      }
    }

    if (currentActiveScreen === 'voucher') {
      if (e.key === 'Enter' && active && active.classList.contains('vch-nav') && active.tagName !== 'BUTTON') {
        e.preventDefault(); moveGroupFocus('#screenVoucher .vch-nav', active, 1); return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        if (!moveGroupFocus('#screenVoucher .vch-nav', active, -1)) showScreen('dash');
        return;
      }
    }

    if (e.key === 'Escape' && currentActiveScreen !== 'dash') {
      e.preventDefault();
      showScreen('dash');
    }
  });

  // Boot
  refreshDashboard();
  loadHMSFromGoogleSheet(false);
</script>
</body>
</html>
