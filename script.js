const quizData = [
      {
        question: 'Which of the following must be in place before a Target Table schema can be imported into Design?',

        answers: [
          'Field scope must be set in Design',
          'Design must be Synced to Map',
          'ADM must have the table’s schema stored as a System Type',
          'Target contacts must be assigned',
        ],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'The Developer will be responsible for approving mapping decisions for the Target in Map.',
        answers: ['True', 'False'],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'If you want the fields in Design to appear under Map, which field Visibility option is correct?',
        answers: ['Target', 'Source', 'Both', 'All of the above'],
        correctIndexes: [3],
        type: 'single',
      },
      {
        question: 'During the ADM process, how do you ensure that a field is always populated?',
        answers: [
          'Set it as a key field to ensure it can’t be empty',
          'Nothing. This is something that needs to be done directly in the target ERP',
          'Make the field business required',
          'Make the field Optional and register in map the relation between this field and the delivery information',
        ],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'If the Visibility is set to None in Design, you cannot use Map to do the mappings.',
        answers: ['True', 'False'],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'Which user is responsible for performing the Sync to Map?',
        answers: [
          'Business User (Bavita)',
          'Data Expert (Elias)',
          'Team Supervisor (Tyler)',
          'Developer (Dane)',
          'Any of these users, depending on the project',
        ],
        correctIndexes: [4],
        type: 'single',
      },
      {
        question: 'Which is true of the Status of Sync area in Design? Select all that apply.',
        answers: [
          'All Design changes are tracked automatically',
          'The list contains the changes across all Targets',
          'The list shows changes since the last time Sync to Map was performed',
          'Unwanted changes can be identified and corrected before a Sync to Map is performed',
        ],
        correctIndexes: [0, 2, 3],
        type: 'multiple',
      },
      {
        question: 'Which is not part of the mapping process?',
        answers: [
          'Identify the table used for mapping',
          'Sync to Map',
          'Define how the target field will be populated using Action Types',
          'Submit rules for approval',
        ],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'At which level should you map if you want to change all records regardless of where it originated?',
        answers: ['Source', 'Target', 'Design', 'Field'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Which statement is incorrect?',
        answers: [
          'The source database is identified in Map.',
          'You can identify more than one source table in Map to populate a target',
          'Each source is mapped individually',
          'The source table is identified in Map',
        ],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'You can default a subset of records by using the Rule Where Clause.',
        answers: ['True', 'False'],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'Xref and RuleXref are the only action types that are used in the Value Mapping process.',
        answers: ['True', 'False'],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'Which is TRUE about RuleXref?',
        answers: [
          'Value Mapping may be performed without modifying the source',
          'If a rule is not provided for the RuleXref action, you are still able to perform the cross reference part of the process',
          'Target and Source tables are refreshed before performing Value Mapping',
          'Descriptions cannot be displayed when using RuleXref, they can only be displayed for Xref',
        ],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'This Mapping Status is required before a mapping can be submitted for approval:',
        answers: ['Pending Review', 'In Progress', 'Design Required', 'Complete'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'To use the Submit Mapping Approval functionality, highlight:',
        answers: ['1 record', '2 records', '0 records', 'All records with yellow (In Progress) mapping status'],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'Every time there is a new Run ID, the report needs to be generated first.',
        answers: ['True', 'False'],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'Why does the business person need to click on "generate" the report to access it?',
        answers: [
          'This executes the report',
          'This assigns the report to you',
          'This creates a time stamp to compare when the report was assigned to when it was accessed',
        ],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'Bavita, as the business user, thinks that the data on a report is outdated. So she decides to execute the report again. What’s wrong with that statement?',
        answers: [
          'The fact that the report is outdated. Every time there’s new data, the report shows the last information without having to re-execute automatically',
          'Nothing is wrong',
          'She will not be able to re-execute. Developer Dane needs to do it',
        ],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'You can only have one report pushed into the quick list at a time.',
        answers: ['True', 'False'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Who needs to make sure your Stewardship Tier is enabled to pass metrics data to the Knowledge Tier?',
        answers: [
          'Developer Dane',
          'Diane the Data Steward',
          'Tyler, your Supervisor',
          'Syniti Support',
        ],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'What special permissions need to be assigned in the Stewardship Tier to allow stakeholders to see migration dashboards in the Knowledge Tier?',
        answers: [
          'Migration Developer',
          'Admin',
          'Dashboard Business User',
          'None, the dashboards are viewable to any users of your Knowledge Tier instance',
        ],
        correctIndexes: [3],
        type: 'single',
      },
      {
        question: 'Which charts are automatically viewable in the Milestone Reporting tab?',
        answers: [
          'Target Design only',
          'Target Design and Field Mappings',
          'Only Wave level metrics',
          'Target Design, Field Mappings and Rule Build',
        ],
        correctIndexes: [3],
        type: 'single',
      },
      {
        question: 'What will applying the Syniti Guiding Principles assist you in doing?',
        answers: [
          'Shortening the duration of the migration',
          'Developing more advanced migration objects',
          'Making the best decisions and finding the best solutions in a migration',
          'Eliminating defects in the dataset',
        ],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Which is not one of the Syniti guiding principles?',
        answers: [
          'Load Early Load Often',
          'Validate Twice Load Once',
          'Drive Business engagement',
          'Follow the Fifteen Minute Rule',
        ],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Who in the migration team benefits from using the Syniti guiding principles?',
        answers: [
          'Developers',
          'Implementers and Developers',
          'Business Users and Data Experts',
          'Everyone involved in the migration',
        ],
        correctIndexes: [3],
        type: 'single',
      },
      {
        question: 'What is the name for an extract package moving data from the Customer table in the Northwind legacy system into a source database repository?',
        answers: [
          'Customer.sdbNorthwind.Imp',
          'sdbCustomer.Northwind.Imp',
          'sdbCustomer.imp',
          'sdbNorthwind.Customer.Imp',
        ],
        correctIndexes: [3],
        type: 'single',
      },
      {
        question: 'What is the name of the source staging table that will stage transformed data from the Product table in the Southwind legacy system for the MARA target?',
        answers: [
          'ttMARA',
          'stProduct_Southwind_MARA',
          'stMARA_Southwind_Product',
          'ttProduct',
        ],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'What is the name of the target staging table that will stage transformed data from all legacy sources for the KNA1 target system table?',
        answers: ['stKNA1', 'ttKNA1', 'KNA1', 'stKNA1_Southwind_Customers'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'What is the name of a rule view that updates data in the source staging table which originates from Vendors table in the BASIC source system and is mapped to the LIFNR field in the ttLFA1 target staging table?',
        answers: [
          'srLFA1_BASIC_Vendors_zLIFNR_UpdSel',
          'stLFA1_BASIC_Vendors_zLIFNR_UpdSe',
          'svLFA1_BASIC_Vendors_zLIFNR_UpdSel',
          'srLFA1_BASIC_Vendors_zLIFNR_Upd',
        ],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'What is the name of a view that a rule view is dependent on, that updates data for the LAND1 field in the ttLFA1 target table? (Assume the rule view is dependent on only one view)',
        answers: [
          'trLFA1_LAND1_010_UpdSel',
          'trLFA1_LAND1_UpdSel_001',
          'trLFA1_LAND1_UpdSel_010',
          'trLFA1_LAND1_UpdSel_First',
        ],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'What is the name of the view that displays records that are missing values in the Telephone column in the AVM table in the BPCS legacy system with associated target LFA1?',
        answers: [
          'svLFA1_BPCS_AVM_Telephone_IsMissing_UpdSel',
          'srLFA1_BPCS_AVM_Telephone_IsMissing_Sel',
          'tvLFA1_Telephone_IsMissing_Sel',
          'svLFA1_BPCS_AVM_Telephone_IsMissing_Sel',
        ],
        correctIndexes: [3],
        type: 'single',
      },
      {
        question: 'What is the view name for a package exporting data from the ttLFA1 table in the Vendor Master Object in the PTP Process area to be loaded using LSMW?',
        answers: [
          'txLFA1_VendorMaster_PTP_Exp',
          'txLFA1_VendorMaster_PTP_LSMW',
          'tvLFA1_VendorMaster_Export_Sel',
          'trLFA1_VendorMaster_InsSel',
        ],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Which are universal naming convention rules? Select all that apply.',
        answers: [
          'Using medial capitals',
          'Using double spacing',
          'Using underscores',
          'Adding the developer’s initials',
        ],
        correctIndexes: [0, 2],
        type: 'multiple',
      },
      {
        question: 'Which is the correct format for a source table name?',
        answers: [
          '[Prefix][Legacy System]_[Legacy Table]_[Target System Table]',
          '[Prefix][Target System Table]_[Legacy System]_[Legacy Table]_[Action/Suffix]',
          '[Prefix][Target System Table]_[Legacy System]_[Legacy Table]',
          '[Prefix][Target System Table]_[Legacy Table]_[Legacy System]',
        ],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'Which of these would the Naming Convention for view names apply to?',
        answers: ['Rules', 'Reports', 'Export', 'All of the above'],
        correctIndexes: [3],
        type: 'single',
      },
      {
        question: 'Which elements are combined to create a Migration Hierarchy?',
        answers: [
          'Wave, Process Area, Target',
          'Object, Process Area, Wave',
          'Wave, Process Area, Object, Owner',
        ],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Object needs to be assigned to a Process Area before assigning the Process Area to the Wave. Otherwise the Context will not be created correctly.',
        answers: ['True', 'False'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Utility Targets doesn’t use the System Type of the Natural Target.',
        answers: ['True', 'False'],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'Select all that apply',
        answers: [
          'Utility Targets are created as a backup of the Natural ones',
          'Utility Targets do not contain any key fields',
          'Utility Targets can only be created manually; we can’t import them from System Type',
          'Before Syncing to map you need to specify the fields that are going to be part of the migration by activating them',
        ],
        correctIndexes: [1, 2],
        type: 'multiple',
      },
      {
        question: 'Complete the sentence: Utility Targets are created in _________ and then used in _________',
        answers: ['Console', 'Design', 'Map', 'Transform'],
        correctIndexes: [1, 3],
        type: 'multiple',
      },
      {
        question: 'Which is TRUE?',
        answers: [
          'External Source inserts a new record into the target table',
          'External Source relationship is created in Design',
          'External Source appends data from a different database',
          'External Source is not an Update Row',
        ],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'Update Row Source cannot be used to determine relevancy.',
        answers: ['True', 'False'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Utility Columns have the field “visibility” available when creating them but being utility they bypass Map no matter the value we give to the visibility field.',
        answers: ['True', 'False'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Where do you name the active field like in our example of “zActive”?',
        answers: [
          'Design – Append Utility Columns',
          'Map – Vertical View of the source',
          'AutoGen – Create Source Table',
        ],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'The utility column zSource will be present in any installation of the system.',
        answers: ['True', 'False'],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'A field will have the default (*) field group applied only if the user extends it to the field.',
        answers: ['True', 'False'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'The following needs to be included for field group filters:',
        answers: [
          'A table and field',
          'A value only',
          'A database, table, and value',
          'A table, field, and value',
        ],
        correctIndexes: [3],
        type: 'single',
      },
      {
        question: 'Relationship is defined because it is needed for the AutoGen process to successfully create the rule that extracts the data from the Secondary source and successfully append the data to the Add Row Source.',
        answers: ['True', 'False'],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'Which is not TRUE about an Update Row Source?',
        answers: [
          'Requires a relationship to be defined only if AutoGen is creating the rule',
          'No limit to the number of Update Row Sources that can exist for an Add Row',
          'Must contain only one key field',
          'Join will be created automatically if the joining field has the same name and is a key field in both tables',
        ],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'If the secondary table resides in the same database as the primary, you will define it as External Source in Design.',
        answers: ['True', 'False'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'It is not necessary to refresh the target and legacy values prior to using Excel Integration in Value Mapping.',
        answers: ['True', 'False'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Where, on a Stewardship Tier page, can Excel Integration be initiated?',
        answers: ['Admin', 'More Actions', 'Change Settings', 'Vertical View of a row'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Choose the correct order for processing AutoGen',
        answers: [
          'Create Target Tables, Create Source Tables, Create Target Rules, Create Source Rules',
          'Create Source Tables, Create Target Tables, Create Target Rules, Create Source Rules',
          'Create Target Tables, Create Target Rules, Create Source Rules, Create Source Tables',
          'Create Target Tables, Create Target Rules, Create Source Tables, Create Source Rules',
        ],
        correctIndexes: [3],
        type: 'single',
      },
      {
        question: 'You can affect if objects are built by modifying AutoGen level settings.',
        answers: ['True', 'False'],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'If an error occurs during the generation of rules through AutoGen the issue may most likely be found where in ADM?',
        answers: ['Console', 'Design', 'Map', 'AutoGen'],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'In order for a rule to be AutoGenerated it must have a Mapping Status of “In Progress (Yellow)”.',
        answers: ['True', 'False'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Identify which Action types AutoGen will generate a rule',
        answers: ['Copy', 'Manual Rule', 'Xref', 'Not Used', 'Default'],
        correctIndexes: [0, 2, 4],
        type: 'multiple',
      },
      {
        question: 'Select the FALSE statement regarding Mapping Approval',
        answers: [
          'The Mapper approves or rejects mapping',
          'The Developer is notified via the Mapping Approval page',
          'Only mappings with a Mapping Status of Complete show on the Mapping Approval page',
        ],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'Every project performs the Mapping Approval process.',
        answers: ['True', 'False'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: '_________ is updated in Map by Mapping Approval',
        answers: ['Mapping Status', 'Action Status', 'Rule Status', 'Design Status'],
        correctIndexes: [0, 2],
        type: 'multiple',
      },
      {
        question: 'To view the changes for a field, access History in Map.',
        answers: ['True', 'False'],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'What is the proper order when troubleshooting a target?',
        answers: [
          'Reset, Queue, Tasks, fix the issue',
          'Reset, Tasks, fix the issue, Queue',
          'Queue, fix the issue, Tasks, Reset',
          'Queue, Tasks, fix the issue, Reset',
        ],
        correctIndexes: [3],
        type: 'single',
      },
      {
        question: 'You cannot execute a source individually without executing target rules or reports.',
        answers: ['True', 'False'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Which Rule executes last?',
        answers: [
          '120 srLFA1_BASIC00_Vendors_zORT02UpdSel',
          '40 srLFA1_BASIC00_Vendors_zERDATUpdSel',
          '420 srLFA1_BASIC00_Vendors_zKTOKKUpdSel',
          '150 srLFA1_BASIC00_Vendors_zSTRAS2UpdSel',
        ],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'Writing a manual rule requires an Alias to be defined.',
        answers: ['True', 'False'],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'It is not necessary to add ‘Sel’ at the end of a report name as long as you register it in the proper place in Transform.',
        answers: ['True', 'False'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Actionable report types are:',
        answers: [
          'Business Readiness, Target Readiness and Error',
          'Business Readiness, Business Relevancy and Error',
          'Error',
          'Post Load, Business Readiness and Error',
        ],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'Fixed remediations can’t be modified afterwards once in place, that’s why they are called “Fix”.',
        answers: ['True', 'False'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'The flow that best describes the steps to implement Fixed Remediation are (maybe not all steps are listed):',
        answers: [
          'Create an Error Report in SQL, Create a Fix Remediation, AutoGen (Reports with Remediation) to Create the SQL of the Fix Remediation',
          'Create an Error Report in SQL, Register the Error report, Create a Store Procedure to Remediate',
          'Create an Error Report in SQL, Navigate to the Remediation Tab on the Vertical View of the Report',
        ],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'What will happen if we execute our error report at report level twice once there is a remediation in place?',
        answers: [
          'We are going to calculate twice the results',
          'The record count will double',
          'The record count will be zero',
          'The report will not make it to the Review reports page',
        ],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'We can apply only one remediation rule on top of an error report.',
        answers: ['True', 'False'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Select the correct order in which a Rule remediation needs to be implemented:',
        answers: [
          'Create an error report, Create a remediation rule, Register the error report, Register the remediation rule on top of the error report, Process at target level',
          'Create an error report, Register the error report, Create a remediation rule, Register the remediation rule on top of the error report, Process at target level',
          'Create an error report, Create a remediation rule, Register the error report, Register the remediation rule on top of the error report, Process at report level',
        ],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Select the correct process to create an export:',
        answers: [
          'Create a package in Assemble; Create an Export in SQL; Register the Export in ADM; Assign the Package previously created',
          'Create an Export in SQL; Click on the Vertical View of ttLFA1; Select the Export; Add the Export created in SQL',
          'Create a Package in SQL; Create an Export in SQL; Register the Export in ADM',
          'Create an Export in SQL; Register the Export in ADM',
        ],
        correctIndexes: [3],
        type: 'single',
      },
      {
        question: 'An Export cannot have data coming from different Targets.',
        answers: ['True', 'False'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Are Utility Fields necessary in an Export Report? Choose the correct answer',
        answers: [
          'Only Natural Fields are required',
          'Only fields that are going to be loaded in the new system are required',
          'Yes, because they help perform the migration and the load is part of the migration',
          'All of the above',
        ],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'What is the order of the flow when creating a Postload report? Select the correct one',
        answers: [
          'Preload, Load, ADM Migration, Postload Validation',
          'ADM Migration, Preload, Load, Postload Validation',
          'ADM Migration, Load, Preload, Postload',
          'Preload, Load, Postload Validation, ADM Migration',
        ],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'You can register a Postload Validation report on a Natural target.',
        answers: ['True', 'False'],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'While building a Postload in SQL you realize there are fields that you need to include coming from the Preload and fields from the ERP table that have the same name. What should you do?',
        answers: [
          'Alias the fields from the Preload',
          'No action required; SQL knows how to deal with the fields since they are coming from different tables',
          'Alias the fields from the Postload',
        ],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'Select all that apply:',
        answers: [
          'As the full construction needs to be populated manually, the mapping action in Map needs to be manual rule',
          'Right after we have populated the Full Construct page, we need to navigate to transform to see the data populated on the target source',
          'We can enhance the usability of the page by adding validations and properties for the fields in the page',
          'The complete flag is a standard feature that will take the records from the page to the source in Transform only when the flag is active',
        ],
        correctIndexes: [2],
        type: 'multiple',
      },
      {
        question: 'While creating a full construct source in Design, when pressing the sync to map, apart from other things, the new source is added to the system type.',
        answers: ['True', 'False'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'What happens when we save a record without having security for the webapp?',
        answers: [
          'You still see the record, but you can’t edit it',
          'As you don’t have security you will not be able to save any record',
          'You cannot access the page without security',
          'The record is saved but we can’t see it',
        ],
        correctIndexes: [3],
        type: 'single',
      },
      {
        question: 'What is the action that prepopulates the Enrichment Construction page?',
        answers: [
          'Sync to Map',
          'Create the Construct Rule in Automation',
          'Execute the target rules in Transform',
          'A store procedure runs each time we enter Construct from the menu',
        ],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'As soon as the page is created in AutoGen, we can start populating the records.',
        answers: ['True', 'False'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Select the correct one',
        answers: [
          'Enrichment construction pages can only be created for single key page scenario',
          'The flow of enrichment construction starts in map',
          'Enrichment Construction pages can only have a maximum of 10000 records because of server capacity',
        ],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'What is Advanced Data Migration?',
        answers: [
          'A data migration application that facilitates the extraction, transformation, and loading of data from a legacy system into a new target system.',
          'A data management tool that facilitates data analytics.',
          'A data migration tool that allows you to design and load source databases.',
          'A data management application that facilitates loading of data from a legacy system into a new target system.',
        ],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'What is the main benefit of using a Hierarchy in a migration?',
        answers: [
          'To ensure every developer owns an equal amount of migration objects.',
          'To organize and structure the multiple phases of a migration.',
          'To provide a simplified organization chart.',
          'To consolidate migration tracking and metrics.',
        ],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'How can the Hierarchy be leveraged to accelerate the migration?',
        answers: [
          'The Hierarchy allows ADM to automatically develop all subsequent phases after initial phase development.',
          'The Hierarchy recommends development strategies for the migration objects to the developers.',
          'The various elements of the Hierarchy can be copied and used as a baseline in subsequent phases of the migration.',
          'The Hierarchy does not provide acceleration.',
        ],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'Identify primary goal of design.',
        answers: [
          'To map legacy information to target information.',
          'Document the tables, fields, and sources in scope.',
          'To validate data and fields in scope.',
        ],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'What are 3 uses for MAP? (Select all that apply)',
        answers: [
          'Capturing and tracking requirements',
          'Creating user defined reports',
          'Providing specifications for accurate mapping',
          'Identifying target fields in scope',
          'Capturing Customer decisions',
        ],
        correctIndexes: [0, 2, 4],
        type: 'multiple',
      },
      {
        question: 'Which objects can be automatically generated? (Select all that apply)',
        answers: [
          'Source Tables',
          'Target Tables',
          'Target Rules',
          'Target Exports',
          'Reports (Validations)',
        ],
        correctIndexes: [0, 1, 2, 4],
        type: 'multiple',
      },
      {
        question: 'What are the key benefits of ADM Automation? (Select all that apply)',
        answers: [
          'Accelerates migration by building conversion object and rules',
          'Makes all source to target mapping decisions',
          'Provides tracking, metrics, and history',
          'Reduces human error',
          'All of the Above',
        ],
        correctIndexes: [0, 2, 3],
        type: 'multiple',
      },
      {
        question: 'What is the name of the process used by ADM Automation to create migration objects?',
        answers: [
          'AutoGen',
          'AutoBuild',
          'AutoCreate',
          'AutoMap',
          'AutoRun',
        ],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'The primary purpose of Transform is to:',
        answers: [
          'Map target data.',
          'Manually create data.',
          'Prepare data for loading.',
          'Create the hierarchical structure.',
        ],
        correctIndexes: [2],
        type: 'single',
      },
      {
        question: 'Which is not a benefit of the naming convention used in the Syniti Methodology?',
        answers: [
          'Increased organization and efficiency in migrations',
          'Universal industry standard',
          'Objects are easily identified and understood',
          'Work can be reassigned with reduced knowledge transfer',
        ],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Select all objects that utilize the Syniti Naming Convention in a migration. (Select all that apply)',
        answers: [
          'Repositories',
          'User ID\'s',
          'Data Transport Packages',
          'Staging Tables',
          'Customer-Supplied Files',
          'Conversion Views and Procedures',
          'Reports and Validations',
        ],
        correctIndexes: [0, 2, 3, 5, 6],
        type: 'multiple',
      },
      {
        question: 'Where does a scope change begin in ADM?',
        answers: [
          'Design',
          'Map',
          'Common',
          'Collect',
        ],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'What is the benefit of using Waves as templates?',
        answers: [
          'Additional Waves are not needed in the migration project.',
          'The work done in a previous Wave can be leveraged to accelerate development.',
          'Eliminates development in additional waves.',
          'Provides development tracking.',
        ],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Enrichment construction allows us to insert a completely new record not coming from other sources.',
        answers: ['True', 'False'],
        correctIndexes: [1],
        type: 'single',
      },
      {
        question: 'Is Construct used to fill in new data required in a future target ERP when the current ERP lacks fields?',
        answers: ['True', 'False'],
        correctIndexes: [0],
        type: 'single',
      },
      {
        question: 'Match the roles to responsibilities.',
        answers: [
          'Bavita - Business User - Provide input on field scope & configuration',
          'Elias - Data Expert - Advise team on technical matters',
          'Dane - Developer - Maintains configuration in Design',
        ],
        correctIndexes: [0, 1, 2],
        type: 'multiple',
      },
    ];

const mockQuestionCount = 60;
const mockExamDurationSeconds = 90 * 60;
const mockWarningThreshold = 30 * 60;
const mock10MinutesThreshold = 10 * 60;
let timeRemaining = mockExamDurationSeconds;
let timerInterval = null;
const mockTimer = document.getElementById('mock-timer');
const mockExamBanner = document.getElementById('mock-exam-banner');
const isMockExam = !!mockTimer;
let mock30MinuteWarningShown = false;
let mock10MinuteWarningShown = false;

let currentQuestionIndex = 0;
let questionState = quizData.map(() => ({ submitted: false, correct: false, selectedIndexes: [] }));

const questionContainer = document.getElementById('question-container');
const statusText = document.getElementById('status');
const scoreText = document.getElementById('score');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const randomizeBtn = document.getElementById('randomize-btn');
const questionsListEl = document.getElementById('questions-list');

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${minutes}:${secs}`;
}

function getShuffledOrder(length) {
    return Array.from({ length }, (_, index) => index).sort(() => Math.random() - 0.5);
}

function initializeMockExam() {
    if (!isMockExam) return;
    quizData.sort(() => Math.random() - 0.5);
    quizData.length = Math.min(quizData.length, mockQuestionCount);
    questionState = quizData.map(item => ({
        submitted: false,
        correct: false,
        selectedIndexes: [],
        answerOrder: getShuffledOrder(item.answers.length),
    }));
}

function startMockTimer() {
    if (!isMockExam) return;
    mockExamBanner.style.display = 'block';
    mockTimer.style.display = 'block';
    mockTimer.textContent = `Time remaining: ${formatTime(timeRemaining)}`;

    timerInterval = setInterval(() => {
        timeRemaining -= 1;
        if (timeRemaining < 0) {
            clearInterval(timerInterval);
            mockTimer.textContent = 'Time is up!';
            submitBtn.disabled = true;
            prevBtn.disabled = true;
            nextBtn.disabled = true;
            if (randomizeBtn) randomizeBtn.disabled = true;
            statusText.textContent = 'Time has expired. Review your completed answers and score.';
            statusText.className = 'status wrong';
            return;
        }

        if (!mock30MinuteWarningShown && timeRemaining === mockWarningThreshold) {
            mock30MinuteWarningShown = true;
            mockTimer.classList.add('mock-timer-warning');
            showToast('30 minutes remaining!');
        }

        if (!mock10MinuteWarningShown && timeRemaining === mock10MinutesThreshold) {
            mock10MinuteWarningShown = true;
            mockTimer.classList.add('mock-timer-ten-warning');
            showToast('10 minutes remaining!');
        }

        mockTimer.textContent = `Time remaining: ${formatTime(timeRemaining)}`;
    }, 1000);
}

function updateScoreDisplay() {
    const correctCount = questionState.filter(q => q.submitted && q.correct).length;
    const attemptedCount = questionState.filter(q => q.submitted).length;
    scoreText.textContent = `Score: ${correctCount} / ${quizData.length} (${attemptedCount} attempted)`;
    scoreText.className = 'status';
}

function renderQuestion() {
    const item = quizData[currentQuestionIndex];
    const state = questionState[currentQuestionIndex];
    statusText.textContent = '';
    statusText.className = 'status';

    const hint = item.type === 'multiple' ? '(Select all that apply)' + (item.answers.length > 1 ? ` (${item.correctIndexes.length} options)` : '') : '(Select one answer)';
    const answerOrder = state.answerOrder || (isMockExam ? getShuffledOrder(item.answers.length) : Array.from({ length: item.answers.length }, (_, index) => index));
    if (isMockExam && !state.answerOrder) {
        state.answerOrder = answerOrder;
    }

    const answerInputs = answerOrder
    .map(originalIndex => {
        const checked = state.selectedIndexes.includes(originalIndex) ? 'checked' : '';
        const disabled = state.submitted ? 'disabled' : '';
        return `
        <label class="answer-option" data-index="${originalIndex}">
        <input type="${item.type === 'multiple' ? 'checkbox' : 'radio'}" name="answer" value="${originalIndex}" ${checked} ${disabled} />
        <span>${item.answers[originalIndex]}</span>
        </label>
    `;
    })
    .join('');

    questionContainer.innerHTML = `
    <div class="question">${currentQuestionIndex + 1}. ${item.question}</div>
    <div class="hint">${hint}</div>
    <div class="answers">${answerInputs}</div>
    `;

    const labels = questionContainer.querySelectorAll('label.answer-option');
    if (state.submitted) {
    labels.forEach(label => {
        const index = Number(label.dataset.index);
        const isSelected = state.selectedIndexes.includes(index);
        const isCorrectAnswer = item.correctIndexes.includes(index);

        label.classList.remove('correct', 'wrong');
        if (isSelected && isCorrectAnswer) {
        label.classList.add('correct');
        } else if (isSelected && !isCorrectAnswer) {
        label.classList.add('wrong');
        } else if (!isSelected && isCorrectAnswer) {
        label.classList.add('correct');
        }
    });

    if (state.correct) {
        statusText.textContent = 'Correct! Nice work.';
        showFeedback(true);
    } else {
        const correctOptions = item.correctIndexes
        .map(index => item.answers[index])
        .join(' / ');
        statusText.textContent = `Incorrect. Correct answer(s): ${correctOptions}`;
        showFeedback(false);
    }
    }

    submitBtn.disabled = state.submitted;
    updateScoreDisplay();
    renderQuestionList();
}

function renderQuestionList() {
    const listHtml = quizData.map((item, index) => {
    const state = questionState[index];
    const statusClass = state.submitted ? (state.correct ? 'correct' : 'wrong') : '';
    const label = `Question ${index + 1}: ${item.question}`;
    const shortLabel = label.length > 60 ? label.slice(0, 60) + '...' : label;
    return `
        <button type="button" class="question-nav-item ${statusClass} ${index === currentQuestionIndex ? 'active' : ''}" data-index="${index}" title="${label}">
        ${shortLabel}
        </button>
    `;
    }).join('');
    questionsListEl.innerHTML = listHtml;
}

function renderFinalScoreScreen() {
    const correctCount = questionState.filter(q => q.submitted && q.correct).length;
    questionContainer.innerHTML = `
    <div class="question">Quiz Completed!</div>
    <div class="score">Your final score is ${correctCount} out of ${quizData.length}.</div>
    <div class="score">You scored a ${((correctCount / quizData.length) * 100).toFixed(2)}%!</div>
    `;
    statusText.textContent = '';
    prevBtn.style.display = 'none';
    mockTimer.style.display = 'none';
    mockExamBanner.style.display = 'none';
    randomizeBtn.style.display = 'none';
    nextBtn.style.display = 'none';
    submitBtn.style.display = 'none';
}

function getSelectedIndexes() {
    const inputs = questionContainer.querySelectorAll('input[name="answer"]');
    const values = [];
    inputs.forEach(input => {
    if (input.checked) {
        values.push(Number(input.value));
    }
    });
    return values;
}

function arraysEqual(a, b) {
    if (a.length !== b.length) return false;
    const sortedA = [...a].sort((x, y) => x - y);
    const sortedB = [...b].sort((x, y) => x - y);
    return sortedA.every((value, index) => value === sortedB[index]);
}

function showFeedback(correct) {
    statusText.className = correct ? 'status correct' : 'status wrong';
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;

    const existing = document.querySelector('.toast-container');
    const container = existing || (() => {
        const wrapper = document.createElement('div');
        wrapper.className = 'toast-container';
        document.body.appendChild(wrapper);
        return wrapper;
    })();

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('toast-hidden');
        toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    }, 4500);
}

function randomizeQuestions() {
    quizData.sort(() => Math.random() - 0.5);
    questionState = quizData.map(item => ({
        submitted: false,
        correct: false,
        selectedIndexes: [],
        answerOrder: isMockExam ? getShuffledOrder(item.answers.length) : undefined,
    }));
    currentQuestionIndex = 0;
    renderQuestion();
    updateScoreDisplay();
    renderQuestionList();
}

function submitAnswer() {
    const item = quizData[currentQuestionIndex];
    const selectedIndexes = getSelectedIndexes();

    if (selectedIndexes.length === 0) {
    statusText.textContent = 'Please choose at least one answer before submitting.';
    statusText.className = 'status wrong';
    return;
    }

    const isCorrect = arraysEqual(selectedIndexes, item.correctIndexes);
    questionState[currentQuestionIndex] = {
    submitted: true,
    correct: isCorrect,
    selectedIndexes,
    };

    const labels = questionContainer.querySelectorAll('label.answer-option');
    labels.forEach(label => {
    const index = Number(label.dataset.index);
    const isSelected = selectedIndexes.includes(index);
    const isCorrectAnswer = item.correctIndexes.includes(index);

    label.classList.remove('correct', 'wrong');
    if (isSelected && isCorrectAnswer) {
        label.classList.add('correct');
    } else if (isSelected && !isCorrectAnswer) {
        label.classList.add('wrong');
    } else if (!isSelected && isCorrectAnswer) {
        label.classList.add('correct');
    }
    });

    if (isCorrect) {
    statusText.textContent = 'Correct! Nice work.';
    showFeedback(true);
    } else {
    const correctOptions = item.correctIndexes
        .map(index => item.answers[index])
        .join(' / ');
    statusText.textContent = `Incorrect. Correct answer(s): ${correctOptions}`;
    showFeedback(false);
    }

    submitBtn.disabled = true;
    questionContainer.querySelectorAll('input[name="answer"]').forEach(input => input.disabled = true);
    updateScoreDisplay();
    // If every question has been submitted, show the final score screen
    if (questionState.every(q => q.submitted)) {
    renderFinalScoreScreen();
    }
}

prevBtn.addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
    currentQuestionIndex -= 1;
    renderQuestion();
    }
});

nextBtn.addEventListener('click', () => {
    if (currentQuestionIndex < quizData.length - 1) {
    currentQuestionIndex += 1;
    renderQuestion();
    }
});

submitBtn?.addEventListener('click', submitAnswer);
if (randomizeBtn) {
    randomizeBtn.addEventListener('click', randomizeQuestions);
}

questionsListEl.addEventListener('click', (e) => {
    const navItem = e.target.closest('.question-nav-item');
    if (navItem) {
    const index = Number(navItem.dataset.index);
    currentQuestionIndex = index;
    renderQuestion();
    }
});

initializeMockExam();
renderQuestion();
startMockTimer();
if (quizData.length === 0) {
    renderFinalScoreScreen();
}