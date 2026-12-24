/*
 * ***** BEGIN LICENSE BLOCK *****
 * Zimbra Collaboration Suite Server
 * Copyright (C) 2009, 2011, 2012, 2014, 2016 Synacor, Inc.
 *
 * The contents of this file are subject to the Common Public Attribution License Version 1.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at: https://www.zimbra.com/license
 * The License is based on the Mozilla Public License Version 1.1 but Sections 14 and 15
 * have been added to cover use of software over a computer network and provide for limited attribution
 * for the Original Developer. In addition, Exhibit A has been modified to be consistent with Exhibit B.
 *
 * Software distributed under the License is distributed on an "AS IS" basis,
 * WITHOUT WARRANTY OF ANY KIND, either express or implied.
 * See the License for the specific language governing rights and limitations under the License.
 * The Original Code is Zimbra Open Source Web Client.
 * The Initial Developer of the Original Code is Zimbra, Inc.  All rights to the Original Code were
 * transferred by Zimbra, Inc. to Synacor, Inc. on September 14, 2015.
 *
 * All portions of the code are Copyright (C) 2009, 2011, 2012, 2014, 2016 Synacor, Inc. All Rights Reserved.
 * ***** END LICENSE BLOCK *****
 */
ZaVersionCheckXFormView = function(parent, entry) {
	ZaTabView.call(this, parent, "ZaVersionCheckXFormView", undefined, "VERSION_EDIT");
	this.TAB_INDEX = 0;	
	this.criticalChoices = new XFormChoices([{value:"1",label:com_zimbra_adminversioncheck.Critical},
		{value:"0",label:com_zimbra_adminversioncheck.NotCritical}], XFormChoices.OBJECT_LIST, "value", "label");
	this.initForm(ZaVersionCheck.myXModel,this.getMyXForm(entry), null);
}

ZaVersionCheckXFormView.prototype = new ZaTabView();
ZaVersionCheckXFormView.prototype.constructor = ZaVersionCheckXFormView;
ZaTabView.XFormModifiers["ZaVersionCheckXFormView"] = new Array();

ZaVersionCheckXFormView.prototype.getTitle =
function () {
	return com_zimbra_adminversioncheck.VersionCheck_view_title;
}

ZaVersionCheckXFormView.prototype.getTabIcon =
function () {
	return "Refresh";
}

ZaVersionCheckXFormView.prototype.getTabTitle =
function () {
	return this.getTitle();
}

ZaVersionCheckXFormView.prototype.getTabToolTip =
function () {
	return this.getTitle ();
}

ZaVersionCheckXFormView.CONFIG_TAB_ATTRS = [];
ZaVersionCheckXFormView.CONFIG_TAB_RIGHTS = [];

ZaVersionCheckXFormView.STATUS_TAB_ATTRS = [];
ZaVersionCheckXFormView.STATUS_TAB_RIGHTS = [];

ZaVersionCheckXFormView.checkLastAttemptFailed = function() {
	return (this.getInstanceValue(ZaVersionCheck.A_zimbraVersionCheckLastAttempt) != this.getInstanceValue(ZaVersionCheck.A_zimbraVersionCheckLastSuccess));	
}

// Show the update alert only when a newer version is available.
ZaVersionCheckXFormView.hasEligibleUpdate = function() {
	return Boolean(ZaVersionCheck.getEligibleUpdate(this.getInstance ? this.getInstance() : null));
};

// Show the up-to-date message when there is no eligible update.
ZaVersionCheckXFormView.noEligibleUpdate = function() {
	return !ZaVersionCheckXFormView.hasEligibleUpdate.call(this);
};

// Give the update alert enough room for its message and links.
ZaVersionCheckXFormView.UpdateAlertItem = function() {};
XFormItemFactory.createItemType("_VERSION_CHECK_UPDATE_ALERT_", "version_check_update_alert",
	ZaVersionCheckXFormView.UpdateAlertItem, Dwt_Alert_XFormItem);

ZaVersionCheckXFormView.UpdateAlertItem.prototype.constructWidget = function() {
	var alert = Dwt_Alert_XFormItem.prototype.constructWidget.call(this);
	var content = alert.getHtmlElement().querySelector(".DwtAlertContent");
	content.style.width = "100%";
	content.closest("table").style.width = "100%";
	return alert;
};

ZaVersionCheckXFormView.getUpdateUrlHtml = function(value) {
	var url = ZaVersionCheck.sanitizeExternalUrl(value);
	if (!url) return "";
	var encodedUrl = AjxStringUtil.htmlEncode(url);
	return '<a href="' + encodedUrl.replace(/"/g, "&quot;") +
		'" target="_blank" rel="noopener noreferrer">' + encodedUrl + '</a>';
};

// Build the update message and links shown in the alert.
ZaVersionCheckXFormView.getEligibleUpdateBannerHtml = function() {
	var eligible = ZaVersionCheck.getEligibleUpdate(this.getInstance ? this.getInstance() : null);
	if (!eligible) return "";

	var banner = ZaVersionCheck.getUpdateBannerInfo(eligible);
	var msg = banner.message;
	var links = [];

	var notesUrl = banner.releaseNotesURL;
	if (notesUrl) {
		links.push(
			'<a href="' + AjxStringUtil.htmlEncode(notesUrl).replace(/"/g, "&quot;") + '" target="_blank" rel="noopener noreferrer" ' +
			'style="color:#369; text-decoration:none; margin-left:16px; white-space:nowrap;">' +
			AjxStringUtil.htmlEncode(com_zimbra_adminversioncheck.LBL_ReleaseNotes) + '</a>'
		);
	}

	var downloadUrl = banner.downloadUrl;
	if (downloadUrl) {
		links.push(
			'<a href="' + AjxStringUtil.htmlEncode(downloadUrl).replace(/"/g, "&quot;") + '" target="_blank" rel="noopener noreferrer" ' +
			'style="color:#369; text-decoration:none; margin-left:16px; white-space:nowrap;">' +
			AjxStringUtil.htmlEncode(com_zimbra_adminversioncheck.LBL_DownloadPackage) + '</a>'
		);
	}

	return (
		'<table cellspacing="0" cellpadding="0" border="0" style="width:100%;"><tr>' +
			'<td style="text-align:left; vertical-align:middle;">' + msg + '</td>' +
			'<td style="text-align:right; vertical-align:middle; white-space:nowrap; padding-left:16px;">' + links.join("") + '</td>' +
		'</tr></table>'
	);
};


ZaVersionCheckXFormView.prototype.setObject =
function(entry) {
    this._containedObject = new Object();
	this._containedObject.attrs = new Object();
    for (var a in entry.attrs) {
		var modelItem = this._localXForm.getModel().getItem(a) ;
        if ((modelItem != null && modelItem.type == _LIST_) || (entry.attrs[a] != null && entry.attrs[a] instanceof Array)) {  
        	//need deep clone
            this._containedObject.attrs [a] =
                    ZaItem.deepCloneListItem (entry.attrs[a]);
        } else {
            this._containedObject.attrs[a] = entry.attrs[a];
        }
	}
	this._containedObject.name = entry.name;
	this._containedObject.type = entry.type;

	if(entry.rights)
		this._containedObject.rights = entry.rights;

	if(entry.setAttrs)
		this._containedObject.setAttrs = entry.setAttrs;
	
	if(entry.getAttrs)
		this._containedObject.getAttrs = entry.getAttrs;
		
	if(entry._defaultValues)
		this._containedObject._defaultValues = entry._defaultValues;
	
	if(entry.id)
		this._containedObject.id = entry.id;
	
	if(!entry[ZaModel.currentTab])
		this._containedObject[ZaModel.currentTab] = "1";
	else
		this._containedObject[ZaModel.currentTab] = entry[ZaModel.currentTab];
			
	this._containedObject[ZaVersionCheck.A_zimbraVersionCheckUpdates] = [];
	if(entry[ZaVersionCheck.A_zimbraVersionCheckUpdates]) {
		this._containedObject[ZaVersionCheck.A_zimbraVersionCheckUpdates] = entry[ZaVersionCheck.A_zimbraVersionCheckUpdates]; 
	}
	this._containedObject.eligibleUpdate = entry.eligibleUpdate || null;
	
	this._localXForm.setInstance(this._containedObject);
	//update the tab
    if (!appNewUI)
	    this.updateTab();
}

ZaVersionCheckXFormView.getCustomHeight = function () {
    try {
        var form = this.getForm();
        var totalHeight = parseInt(form.parent.getHtmlElement().style.height);
        var warningHeight = 0;
        var warningPanel = form.getItemsById("xform_warningpanel");
        if (warningPanel && warningPanel[0]) {
            var warningPanelHtml = warningPanel[0].getElement();
            warningHeight =  warningPanelHtml.clientHeight?  warningPanelHtml.clientHeight: warningPanelHtml.offsetHeight;
        }

        var tabbarHeight = 0;
        var tabbarPanel = form.getItemsById("xform_warningpanel");
        if (tabbarPanel && tabbarPanel[0]) {
            var tabbarPanelHtml = tabbarPanel[0].getElement();
            tabbarHeight =  tabbarPanelHtml.clientHeight?  tabbarPanelHtml.clientHeight: tabbarPanelHtml.offsetHeight;
        }

        if (totalHeight > (warningHeight + tabbarHeight)) {
            return  (totalHeight - warningHeight - tabbarHeight);
        } else {
            return "100%";
        }
    } catch (ex) {

    }
    return "100%";
}

// Add update alerts and version details to the software updates view.
ZaVersionCheckXFormView.myXFormModifier = function(xFormObject, entry) {
	xFormObject.tableCssStyle = "width:100%;overflow:auto;";
	var _tab1, _tab2;
	_tab1 = ++this.TAB_INDEX;
	_tab2 = ++this.TAB_INDEX;
    var tabBarChoices = [
    	{value:_tab1, label:com_zimbra_adminversioncheck.TABT_ConfigPage},
    	{value:_tab2, label:com_zimbra_adminversioncheck.TABT_UpdatesPage}
    ] ;
    var case1 = {type:_ZATABCASE_, caseKey:_tab1,
		colSizes:["auto"],numCols:1,
        getCustomHeight: ZaVersionCheckXFormView.getCustomHeight,
		items:[
			{type:_ZAGROUP_,
				items:[
					{ref:ZaVersionCheck.A_zimbraVersionCheckServer, type: _OSELECT1_, 
						label:com_zimbra_adminversioncheck.VersionCheckServer,
						editable:false, choices: ZaApp.getInstance().getServerIdListChoices(), 
						enableDisableChecks:[],
						visibilityChecks:[],
						tableCssStyle: "height: 15px",
						required:true
				  	},
					{ type: _DWT_ALERT_,colSpan:"*",
					  containerCssStyle: "padding-bottom:0px",
					  style: DwtAlert.WARNING,
					  iconVisible: false,
					  ref:ZaVersionCheck.A_zimbraVersionCheckServer,
					  getDisplayValue:function(val) {
					  	return AjxMessageFormat.format(com_zimbra_adminversioncheck.Alert_Crontab, [ZaApp.getInstance().getServerMap()[val]]);
					  },
					  bmolsnr:true
					  //content: com_zimbra_adminversioncheck.Alert_Crontab
					},				  	
				  	{ref:ZaVersionCheck.A_zimbraVersionCheckInterval,
				  		type:_LIFETIME_, 
				  		label:com_zimbra_adminversioncheck.LBL_zimbraVersionCheckInterval,labelLocation:_LEFT_
				  	},
					{ref:ZaVersionCheck.A_zimbraVersionCheckURL, type:_TEXTFIELD_, 
						label:com_zimbra_adminversioncheck.LBL_zimbraVersionCheckURL, width:250, required:true
  					},
  					{type:_CHECKBOX_, ref:ZaVersionCheck.A_zimbraVersionCheckSendNotifications,
  						label:com_zimbra_adminversioncheck.LBL_zimbraVersionCheckSendNotifications,
						trueValue:"TRUE",falseValue:"FALSE",
						enableDisableChecks:[],visibilityChecks:[]
					},
					{ type: _DWT_ALERT_,colSpan:"*",
						  containerCssStyle: "padding-bottom:0px",
						  style: DwtAlert.WARNING,
						  iconVisible: false, content:com_zimbra_adminversioncheck.NoteSendingNotificationFromAddress
					},
					{ref:ZaVersionCheck.A_zimbraVersionCheckNotificationEmail, type:_TEXTFIELD_, 
						label:com_zimbra_adminversioncheck.LBL_zimbraVersionCheckNotificationEmail, width:250,
						visibilityChecks:[],
						enableDisableChangeEventSources:[ZaVersionCheck.A_zimbraVersionCheckSendNotifications],
						enableDisableChecks:[[XForm.checkInstanceValue,ZaVersionCheck.A_zimbraVersionCheckSendNotifications,"TRUE"]]						
  					},
  					{ref:ZaVersionCheck.A_zimbraVersionCheckNotificationEmailFrom, type:_TEXTFIELD_,
						visibilityChecks:[],
						enableDisableChangeEventSources:[ZaVersionCheck.A_zimbraVersionCheckSendNotifications],
						enableDisableChecks:[[XForm.checkInstanceValue,ZaVersionCheck.A_zimbraVersionCheckSendNotifications,"TRUE"]],
  						label:com_zimbra_adminversioncheck.LBL_zimbraVersionCheckNotificationEmailFrom
  					},
					{ref:ZaVersionCheck.A_zimbraVersionCheckNotificationSubject, type:_TEXTFIELD_, 
						label:com_zimbra_adminversioncheck.LBL_zimbraVersionCheckNotificationSubject, width:250,
						visibilityChecks:[],
						enableDisableChangeEventSources:[ZaVersionCheck.A_zimbraVersionCheckSendNotifications],
						enableDisableChecks:[[XForm.checkInstanceValue,ZaVersionCheck.A_zimbraVersionCheckSendNotifications,"TRUE"]]						
  					},  					
					{type:_TEXTAREA_, ref:ZaVersionCheck.A_zimbraVersionCheckNotificationBody,
						label:com_zimbra_adminversioncheck.LBL_zimbraVersionCheckNotificationBody,
						visibilityChecks:[],
						enableDisableChangeEventSources:[ZaVersionCheck.A_zimbraVersionCheckSendNotifications],
						enableDisableChecks:[[XForm.checkInstanceValue,ZaVersionCheck.A_zimbraVersionCheckSendNotifications,"TRUE"]]
					}  					
                ]
			}
		]
	};    
    var case2 = {type:_ZATABCASE_, caseKey:_tab2,
        getCustomHeight: ZaVersionCheckXFormView.getCustomHeight,
    	colSizes:["auto"],numCols:1,
    	items:[
			{type:_ZAGROUP_,colSizes:["275","*"],items:[
	    		{ref:ZaVersionCheck.A_zimbraVersionCheckLastAttempt,type:_OUTPUT_,
	    			label:com_zimbra_adminversioncheck.LBL_zimbraVersionCheckLastAttempt,
	    			getDisplayValue:function(val) {
	    				return ZaVersionCheck.getAttemptTime(val);
	    			}
	    		},
	    		{ref:ZaVersionCheck.A_zimbraVersionCheckLastSuccess,type:_OUTPUT_,
	    			label:com_zimbra_adminversioncheck.LBL_zimbraVersionCheckLastSuccess,
	    			getDisplayValue:function(val) {
	    				return ZaVersionCheck.getAttemptTime(val);
	    			}	    			
	    		},
	    		{
	    			ref:ZaVersionCheck.A_zimbraVersionCheckUpdates,
	    			type:_REPEAT_,
	    			colSpan:"*",
	    			bmolsnr:true,
					align:_LEFT_,
					repeatInstance:"",
					showAddButton:false,
					showRemoveButton:false,
					showAddOnNextRow:false,
					visibilityChecks:[[XForm.checkInstanceValueNotEmty,ZaVersionCheck.A_zimbraVersionCheckUpdates]],
					visibilityChangeEventSources:[ZaVersionCheck.A_zimbraVersionCheckUpdates],
					items: [
						{type:_GROUP_,
							numCols:4,
							colSizes:["200","100","250","250"],				
							items:[
								{ 
									ref:ZaVersionCheck.A_zimbraVersionCheckUpdateShortversion, 
									type: _OUTPUT_, label:null,labelLocation:_NONE_, containerCssStyle:"text-align:right"
								},
								{ 
									ref:ZaVersionCheck.A_zimbraVersionCheckUpdateCritical, 
									type: _OUTPUT_, label:null,labelLocation:_NONE_,
									choices:this.criticalChoices, containerCssStyle:"text-align:center"
								},
								{ 
									ref:ZaVersionCheck.A_zimbraVersionCheckUpdateUpdateURL, 
									type: _OUTPUT_, label:null,labelLocation:_NONE_, containerCssStyle:"text-align:center",
									getDisplayValue: ZaVersionCheckXFormView.getUpdateUrlHtml
								},
								{ 
									ref:ZaVersionCheck.A_zimbraVersionCheckUpdateReleaseNotesURL, 
									type: _OUTPUT_, label:null,labelLocation:_NONE_, containerCssStyle:"text-align:center",
									getDisplayValue: ZaVersionCheckXFormView.getUpdateUrlHtml
								}
							]
						}
					]
	    				
	    		}]
			}
    	]
    }
    var switchItems = [case1,case2];
    xFormObject.items = [
        { type:_GROUP_, id:"xform_warningpanel", colSpan:"*", width: "100%", cols:["auto"], items:[
            { type: _DWT_ALERT_,cssClass: "DwtTabTable",
                visibilityChecks:[ZaVersionCheckXFormView.checkLastAttemptFailed],
                visibilityChangeEventSources:[ZaVersionCheck.A_zimbraVersionCheckLastAttempt,ZaVersionCheck.A_zimbraVersionCheckLastSuccess],
                containerCssStyle: "padding-bottom:0px",
                style: DwtAlert.CRITICAL,
                iconVisible: true,
                content: com_zimbra_adminversioncheck.WARNING_LAST_ATTEMPT_FAILED,
                colSpan:"*"
            },
            { type: _VERSION_CHECK_UPDATE_ALERT_,cssClass: "DwtTabTable",
                visibilityChecks:[ZaVersionCheckXFormView.hasEligibleUpdate],
                visibilityChangeEventSources:[ZaVersionCheck.A_zimbraVersionCheckUpdates],
                containerCssStyle: "padding-bottom:0px",
                style: DwtAlert.INFORMATION,
                iconVisible: true,
                ref: ZaVersionCheck.A_zimbraVersionCheckUpdates,
                getDisplayValue: ZaVersionCheckXFormView.getEligibleUpdateBannerHtml,
                colSpan:"*",
            },
            { type: _DWT_ALERT_,cssClass: "DwtTabTable",
                visibilityChecks:[ZaVersionCheckXFormView.noEligibleUpdate],
                visibilityChangeEventSources:[ZaVersionCheck.A_zimbraVersionCheckUpdates],
                containerCssStyle: "padding-bottom:0px",
                style: DwtAlert.INFORMATION,
                iconVisible: true,
                content: com_zimbra_adminversioncheck.ServerIsUpToDate,
                colSpan:"*"
            }
        ]},
		{type:_TAB_BAR_,  ref:ZaModel.currentTab,id:"xform_tabbar",
		 	containerCssStyle: "padding-top:0px",
			choices: tabBarChoices 
		},
		{type:_SWITCH_, items: switchItems}
	];	
}
ZaTabView.XFormModifiers["ZaVersionCheckXFormView"].push(ZaVersionCheckXFormView.myXFormModifier);
