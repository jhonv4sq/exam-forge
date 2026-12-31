var e={1:{question:`You need to address the data concerns before creating the data model. What should you do in Power Query Editor?`,options:{type:`single`,answers:{A:`Select Column distribution.`,B:`Select the sales_amount column and apply a number filter.`,C:`Select Column profile, and then select the sales_amount column.`,D:`Transform the sales_amount column to replace negative values with 0.`}},answer:`C`,alert:``,explanation:`The data concern is to verify the sales data for negative sales amounts. The first step is to inspect the data, not to change it.

Column profile in Power Query Editor shows detailed statistics for the selected column (count, errors, empty, distinct, unique, min, max, average…) plus a value distribution chart. Selecting sales_amount lets you see immediately whether the minimum value is negative and how many such rows exist.`,incorrects_explanation:`• A: Column distribution only shows distinct/unique counts and a frequency histogram per column; it does not show min/max statistics needed to detect negative values.
• B: A number filter removes or keeps rows; it changes the data instead of verifying its quality.
• D: Replacing negative values is a corrective transformation that assumes the problem and the fix are already known; the requirement is to verify the data.`,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},2:{question:`You need to create a calculated column to display the month based on the reporting requirements. Which DAX expression should you use?`,options:{type:`single`,answers:{A:`FORMAT('Date'[date], "MMM YYYY")`,B:`FORMAT('Date'[date], "M YY")`,C:`FORMAT('Date'[date_id], "MMM") & "" & FORMAT('Date'[year], "#")`,D:`FORMAT('Date'[date_id], "MMM YYYY")`}},answer:`A`,alert:``,explanation:`The requirement is to show the month as in the example "Feb 2020". The format string "MMM YYYY" returns the three-letter month abbreviation followed by the four-digit year.

It must be applied to 'Date'[date], which is the only column of the Date data type. 'Date'[date_id] is an integer in yyyymmdd format, so date format strings do not interpret it as a date.`,incorrects_explanation:`• B: "M YY" returns "2 20" instead of "Feb 2020".
• C: date_id is an integer (yyyymmdd), not a date, so "MMM" does not return the month name; the concatenation also has no space between month and year.
• D: date_id is an integer key (e.g. 20200215), so applying a date format string to it does not return the correct month and year.`,referencies:`Microsoft Learn – FORMAT function (DAX) (https://learn.microsoft.com/en-us/dax/format-function-dax)
Microsoft Learn – Custom date and time formats for the FORMAT function (https://learn.microsoft.com/en-us/dax/custom-date-and-time-formats-for-the-format-function)`},3:{question:`You need to create the required relationship for the executive's visual. What should you do before you can create the relationship?`,options:{type:`single`,answers:{A:`Change the data type of Sales[region_id] to Whole Number.`,B:`In the Sales table, add a measure for SUM(sales_amount).`,C:`Change the data type of Sales[sales_id] to Text.`,D:`Change the data type of Sales[region_id] to Decimal Number.`}},answer:`A`,alert:``,explanation:`Executives need a visual that shows sales by region, so Sales must be related to Sales_Region on region_id. In the source schema, Sales_Region[region_id] is an Integer, but Sales[region_id] is a Varchar.

The columns used in a relationship must have the same data type. Changing Sales[region_id] to Whole Number makes it match Sales_Region[region_id], so the one-to-many relationship can be created.`,incorrects_explanation:`• B: A measure is used for calculations in visuals; it has no effect on whether a relationship can be created.
• C: sales_id is not involved in the relationship to the region table.
• D: Decimal Number would still not match the Whole Number type of Sales_Region[region_id], and decimal types are not appropriate for keys.`,referencies:`Microsoft Learn – Create and manage relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-create-and-manage-relationships)
Microsoft Learn – Data types in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-types)`},4:{question:`What should you create to meet the reporting requirements of the sales department?`,options:{type:`single`,answers:{A:`a measure that uses a formula of SUM(Sales[sales_id])`,B:`a calculated column that uses a formula of COUNTA(Sales[sales_id])`,C:`a measure that uses a formula of COUNTROWS(Sales)`,D:`a calculated column that uses a formula of SUM(Sales[sales_id])`}},answer:`C`,alert:``,explanation:`The sales department requires reports that contain the number of sales transactions. Each row in Sales is one transaction, so COUNTROWS(Sales) returns the number of transactions.

It must be a measure so that it is evaluated dynamically in the filter context of each visual (by region, month, etc.).`,incorrects_explanation:`• A: Summing an identifier returns a meaningless number, not a count of transactions.
• B: A calculated column is computed per row at refresh time and stores the same table-wide total in every row; it does not respond to report filters as a measure does.
• D: Combines both problems: a meaningless sum of IDs stored in a calculated column.`,referencies:`Microsoft Learn – COUNTROWS function (DAX) (https://learn.microsoft.com/en-us/dax/countrows-function-dax)
Microsoft Learn – Create measures for data analysis in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures)`},5:{question:`You need to create a relationship between the WeeklyReturns table and the Date table to meet the reporting requirements of the regional managers. What should you do?`,options:{type:`single`,answers:{A:`In the WeeklyReturns table, create a new calculated column named date_id in a format of yyyymmdd and use the calculated column to create a relationship to the Date table.`,B:`Add the WeeklyReturns data to the Sales table by using RELATED DAX functions.`,C:`Create a new table based on the Date table where date_id is unique, and then create a many-to-many relationship to WeeklyReturns.`}},answer:`A`,alert:``,explanation:`Regional managers need to analyze weekly sales and returns. WeeklyReturns only has week_id (yyyyww), which is not unique in the Date table (the week column repeats for every day of the week), so it cannot be used for a one-to-many relationship.

Deriving a date_id (yyyymmdd, e.g. the first day of each week) in WeeklyReturns produces a key that matches the unique Date[date_id] column. A standard one-to-many relationship from Date to WeeklyReturns can then be created, and both Sales and WeeklyReturns can be analyzed by the same Date[week] column.`,incorrects_explanation:`• B: RELATED retrieves values through an existing relationship; it cannot create one, and merging returns into Sales does not fit the grain of the data.
• C: Date[date_id] is already unique, so a new table adds nothing, and a many-to-many relationship is unnecessary and less efficient than a regular one-to-many relationship.`,referencies:`Microsoft Learn – Create and manage relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-create-and-manage-relationships)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},6:{question:`You need to create a KPI visualization to meet the reporting requirements of the sales managers. How should you create the visualization? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-6.png`,answers:{Indicator:{1:`Date[month]`,2:`Sales[sales_amount]`,3:`Sales[sales_id]`,4:`Targets[sales_target]`,5:`Weekly_Returns[total_returns]`},"Trend axis":{1:`Date[month]`,2:`Sales[sales_amount]`,3:`Sales[sales_id]`,4:`Targets[sales_target]`,5:`Weekly_Returns[total_returns]`},"Target goals":{1:`Date[month]`,2:`Sales[sales_amount]`,3:`Sales[sales_id]`,4:`Targets[sales_target]`,5:`Weekly_Returns[total_returns]`}}},answer:{Indicator:`2`,"Trend axis":`1`,"Target goals":`4`},alert:``,explanation:`The sales managers require a visual to analyze sales performance versus sales targets. In a KPI visual:

• Indicator is the value being measured: the sales amount, Sales[sales_amount].
• Trend axis is the time field used to draw the background trend: Date[month].
• Target goals is the value the indicator is compared with: Targets[sales_target].`,incorrects_explanation:``,referencies:`Microsoft Learn – Create key performance indicator (KPI) visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-kpi)`},7:{question:`You need to provide a solution to provide the sales managers with the required access. What should you include in the solution?`,options:{type:`single`,answers:{A:`Create a security role that has a table filter on the Sales_Manager table where username = USERNAME().`,B:`Create a security role that has a table filter on the Region_Manager table where sales_manager_id = USERPRINCIPALNAME().`,C:`Create a security role that has a table filter on the Sales_Manager table where name = USERNAME().`,D:`Create a security role that has a table filter on the Sales_Manager table where username = sales_manager_id.`}},answer:`A`,alert:``,explanation:`Sales managers must see only the sales data of their own region, which requires dynamic row-level security. The role filters the Sales_Manager table by comparing its username column with the identity of the current user; the filter then propagates through Region_Manager and the region tables to Sales.

[username] = USERNAME()

In the Power BI service, USERNAME() returns the user principal name (UPN), the same value as USERPRINCIPALNAME(), so it matches a username column that stores the users' sign-in names.`,incorrects_explanation:`• B: sales_manager_id is an integer key; it never equals the UPN returned by USERPRINCIPALNAME().
• C: The name column holds a display name, which does not match the UPN returned by USERNAME().
• D: Compares two columns of the same row and does not use the current user's identity, so it is not dynamic security.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Row-level security (RLS) guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance)
Microsoft Learn – USERNAME function (DAX) (https://learn.microsoft.com/en-us/dax/username-function-dax)`},8:{question:`You need to create relationships to meet the reporting requirements of the customer service department. What should you create?`,options:{type:`single`,answers:{A:`an additional date table named ShipDate, a one-to-many relationship from Sales[sales_date_id] to Date[date_id], and a one-to-many relationship from Sales[sales_ship_date_id] to ShipDate[date_id]`,B:`an additional date table named ShipDate, a many-to-many relationship from Sales[sales_date_id] to Date[date_id], and a many-to-many relationship from Sales[sales_ship_date_id] to ShipDate[date_id]`,C:`a one-to-many relationship from Date[date_id] to Sales[sales_date_id] and another one-to-many relationship from Date[date_id] to WeeklyReturns[week_id]`,D:`a one-to-many relationship from Sales[sales_date_id] to Date[date_id] and a one-to-many relationship from Sales[sales_ship_date_id] to Date[date_id]`,E:`a one-to-many relationship from Date[date_id] to Sales[sales_date_id] and another one-to-many relationship from Date[date_id] to Sales[sales_ship_date_id]`}},answer:`A`,alert:``,explanation:`The customer service department needs a visual that can be filtered by both sales month and ship month independently. Date is a role-playing dimension here (sale date and ship date).

Only one relationship between two tables can be active. Adding a second date table, ShipDate, allows two active one-to-many relationships (Date → Sales on sales_date_id and ShipDate → Sales on sales_ship_date_id), so users can put a slicer on each table and filter by both months at the same time without DAX.`,incorrects_explanation:`• B: date_id is unique in the date tables, so the relationships are one-to-many, not many-to-many.
• C: Does not relate the ship date at all, and week_id (yyyyww) does not match date_id (yyyymmdd).
• D: Two relationships between Sales and the same Date table: only one can be active, so the ship date relationship would be inactive and could not be used by a slicer.
• E: Same problem as D: the second relationship would be inactive and would require USERELATIONSHIP in measures, so independent filtering by both dates in a visual is not possible.`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (role-playing dimensions) (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive)`},9:{question:`You publish the semantic model to the Power BI service. For each of the following statements, select Yes if the statement is true. Otherwise, select No.

NOTE: Each correct selection is worth one point.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-9.png`,answers:{1:`You need an on-premises data gateway to refresh the semantic model.`,2:`You need to configure a scheduled refresh of the semantic model.`,3:`You can use Basic authentication on the semantic model to connect to the data.`}},answer:{1:!0,2:!0,3:!0},alert:`The answer was not in the original PDF; it has been determined from the case (on-premises SQL Server sources, Import mode). The second statement is debatable (the model could be refreshed manually), but a scheduled refresh is needed to keep the data up to date.`,explanation:`Litware's data comes from on-premises SQL Server databases, Excel files and text files. Any on-premises source must be reached from the Power BI service through an on-premises data gateway, so a gateway is required to refresh the model.

The model imports the data, so it only reflects source changes when it is refreshed. To keep the reports current without manual intervention, a scheduled refresh must be configured.

For a SQL Server data source configured on the gateway, the supported authentication methods are Windows and Basic (SQL Server authentication with a database user name and password), so Basic authentication can be used.`,incorrects_explanation:``,referencies:`Microsoft Learn – What is an on-premises data gateway? (https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem)
Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh)
Microsoft Learn – Manage your data source - SQL Server (https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-enterprise-manage-sql)`},10:{question:`You need to get data from the Microsoft SQL Server tables. What should you use to configure the connection?`,options:{type:`single`,answers:{A:`Import that uses a Microsoft account`,B:`DirectQuery that uses the end-user's credentials`,C:`DirectQuery that uses a database credential`,D:`Import that uses a database credential`}},answer:`D`,alert:`The original gave B (DirectQuery with end-user credentials). The case does not require real-time data, and security by region is implemented with RLS in the Power BI model (Q7), so the most defensible answer is D: Import with a database credential (consistent with the Basic authentication in Q9).`,explanation:`Nothing in the case study requires real-time data, and the model needs features that work best in Import mode (calculated columns such as the formatted month, additional date tables, RLS defined in Power BI). Import mode also gives the best query performance.

Security for the sales managers is implemented with row-level security in the Power BI model (a role filtering Sales_Manager by USERNAME()), not in SQL Server, so there is no need to pass the end user's identity to the database. The connection to SQL Server uses a database credential (SQL Server authentication, i.e. Basic authentication on the gateway).`,incorrects_explanation:`• A: A Microsoft account is not an authentication method for an on-premises SQL Server connection.
• B: DirectQuery with SSO is only needed when the security rules are enforced in the source database; here RLS is defined in the Power BI model, and SSO to on-premises SQL Server would also require Kerberos configuration on the gateway.
• C: DirectQuery is not needed because there is no near-real-time requirement, and it limits modeling and performance compared to Import.`,referencies:`Microsoft Learn – Semantic model modes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand)
Microsoft Learn – Manage your data source - SQL Server (https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-enterprise-manage-sql)`},11:{question:`You merge data from Sales_Region, Region_Manager, Sales_Manager, and Manager into a single table named Region. What should you do next to meet the reporting requirements of the executives?`,options:{type:`single`,answers:{A:`Apply row-level security (RLS) to the Region table based on the sales manager username.`,B:`Configure a bi-directional relationship between Region and Sales_Region.`,C:`Create a DAX calculated column that retrieves the region manager from the WeeklyReturns table based on the sales_region_id column.`,D:`In the Region table, create a hierarchy that has the manager name, and then the sales manager name.`}},answer:`D`,alert:`Imprecise question: no option is directly linked to the visual of sales by region; D is the most defensible option and the usual answer.`,explanation:`Executives require a visual that shows sales by region. After denormalizing the region and manager tables into a single Region dimension, the next modeling step is to create a hierarchy in that table so that executives can analyze sales by region and drill down through the management levels (manager → sales manager).`,incorrects_explanation:`• A: RLS by sales manager username addresses the sales managers' requirement, not the executives', and would restrict executives' access to all regions.
• B: Sales_Region was merged into Region and no longer exists as a separate table in the model, so there is nothing to relate it to.
• C: The manager information is already in Region after the merge; retrieving it from WeeklyReturns is redundant and there is no relationship to support it.`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},12:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You create a parameter named DataSourceExcel that holds the file name and location of a Microsoft Excel data source. You need to update the query to reference the parameter instead of multiple hard-coded copies of the location within each query definition.

Solution: In the Power Query M code, you replace references to the Excel file with DataSourceExcel.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`Replacing the hard-coded file path in the M code (for example in the Source step) with the parameter name makes every query use the value stored in DataSourceExcel. If the file location changes, only the parameter value needs to be updated.

Source = Excel.Workbook(File.Contents(DataSourceExcel), null, true)`,incorrects_explanation:`• B: Referencing a parameter in the M code is exactly how query parameters are meant to centralize data source settings.`,referencies:`Microsoft Learn – Using parameters (Power Query) (https://learn.microsoft.com/en-us/power-query/power-query-query-parameters)`},13:{question:`You need to create a visual as shown in the following exhibit.

image/PL-300/PL-300-options-13.png

The indicator color for Total Sales will be based on % Growth to Last Year. The solution must use the existing calculations only. How should you configure the visual? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"Conditional formatting":{1:`Background color`,2:`Data bars`,3:`Font color`,4:`Icons`,5:`Web URL`},"Format by":{1:`Color scale`,2:`Field value`,3:`Rules`}}},answer:{"Conditional formatting":`1`,"Format by":`3`},alert:``,explanation:`In the exhibit, the cell background of Total Sales is colored in discrete bands (green, yellow, red), so the conditional formatting type is Background color.

Format by Rules lets you base the formatting on another field (% Growth to Last Year) and assign a specific color to each range of values (e.g. ≥ 65% green, 60%–65% yellow, < 60% red). Color scale would produce a gradient, and Field value would require a new measure that returns a color, which is not allowed because only existing calculations can be used.`,incorrects_explanation:``,referencies:`Microsoft Learn – Apply conditional formatting in tables and matrixes (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting)`},14:{question:`You are creating a quick measure as shown in the following exhibit.

image/PL-300/PL-300-options-14.png

You need to create a monthly rolling average measure for Sales over time. How should you configure the quick measure calculation? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"Base value":{1:`Month`,2:`Total Cost`,3:`Total Order Qty`,4:`Total Sales`,5:`Year`},Date:{1:`Date`,2:`Month`,3:`Total Sales`,4:`Year`},Period:{1:`Days`,2:`Months`,3:`Quarters`,4:`Years`}}},answer:{"Base value":`4`,Date:`1`,Period:`2`},alert:``,explanation:`The Rolling average quick measure calculates the average of a base value over a number of periods before and/or after each date.

• Base value: the measure to average, Total Sales.
• Date: a date field, the Date column (hierarchy) of the Sales table.
• Period: Months, because the rolling average must be monthly.`,incorrects_explanation:``,referencies:`Microsoft Learn – Use quick measures for common calculations (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-quick-measures)`},15:{question:`You are creating an analytics report that will consume data from the tables shown in the following table.

image/PL-300/PL-300-options-15.png

There is a relationship between the tables. There are no reporting requirements on employee_id and employee_photo. You need to optimize the data model. What should you configure for employee_id and employee_photo? To answer, select the appropriate options in the answer area.`,options:{type:`hotspot`,subtype:`table`,answers:{Employee_id:{1:`Change Type`,2:`Delete`,3:`Hide`,4:`Sort`},Employee_photo:{1:`Change Type`,2:`Delete`,3:`Hide`,4:`Sort`}}},answer:{Employee_id:`3`,Employee_photo:`2`},alert:`The original indicated "Disable load" for employee_photo, but that option does not exist in the answer area (Change Type, Delete, Hide, Sort). The correct answer is Delete: removing the column reduces the size of the model.`,explanation:`employee_id is the key used by the relationship between Sales and Employee, so it cannot be removed. Because it has no reporting use, it should be hidden from report view so that report authors do not see it.

employee_photo is a binary column that is not used by any relationship or report requirement. Deleting (removing) it from the model reduces the model size and refresh time.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},16:{question:`You are configuring a Microsoft Power BI data model to enable users to ask natural language questions by using Q&A. You have a table named Customer that has the following measure.

Customer Count = DISTINCTCOUNT(Customer[CustomerID])

Users frequently refer to customers as subscribers. You need to ensure that the users can get a useful result for "subscriber count" by using Q&A. The solution must minimize the size of the model. What should you do?`,options:{type:`single`,answers:{A:`Add a description of "subscriber count" to the Customer Count measure.`,B:`Set Summarize By to None for the CustomerID column.`,C:`Add a description of "Subscriber" to the Customer table.`,D:`Add a synonym of "subscriber" to the Customer table.`}},answer:`D`,alert:``,explanation:`Q&A uses the linguistic schema of the model, including synonyms, to map user terms to tables, columns and measures. Adding "subscriber" as a synonym of the Customer table lets Q&A interpret "subscriber count" as "customer count" and use the existing measure.

A synonym is only metadata, so it does not increase the model size.`,incorrects_explanation:`• A: Descriptions are shown as tooltips for documentation; Q&A does not use them to resolve terms.
• B: Summarize By sets the default aggregation of a column; it does not teach Q&A any new vocabulary.
• C: A table description is documentation and does not influence how Q&A interprets questions.`,referencies:`Microsoft Learn – Best practices to optimize Q&A in Power BI (https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-best-practices)
Microsoft Learn – Intro to Q&A tooling to train Power BI Q&A (https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-tooling-intro)`},17:{question:`You have a Microsoft Power BI report. The size of the PBIX file is 550 MB. The report is accessed by using an App workspace in shared capacity of powerbi.com. The report uses an imported dataset that contains one fact table. The fact table contains 12 million rows. The dataset is scheduled to refresh twice a day at 08:00 and 17:00. The report is a single page that contains 15 custom visuals and 10 default visuals.

Users say that the report is slow to load the visuals when they access and interact with the report. You need to recommend a solution to improve the performance of the report. What should you recommend?`,options:{type:`single`,answers:{A:`Split the visuals onto multiple pages.`,B:`Implement row-level security (RLS).`,C:`Replace the default visuals with custom visuals.`,D:`Increase the number of times that the dataset is refreshed.`}},answer:`A`,alert:``,explanation:`The single page contains 25 visuals. Each visual sends its own query and must be rendered when the page loads or the user interacts with it, which is one of the most common causes of slow reports.

Splitting the visuals across several focused pages reduces the number of queries and the rendering work per page, improving load and interaction times.`,incorrects_explanation:`• B: RLS is a security feature; it adds filtering overhead and does not improve rendering performance.
• C: Custom visuals are usually slower than the core visuals, so this would make performance worse.
• D: Refresh frequency affects data freshness, not the time needed to query and render the visuals.`,referencies:`Microsoft Learn – Optimization guide for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-optimization)
Microsoft Learn – Use Performance Analyzer to examine report element performance (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-performance-analyzer)`},18:{question:`You have four sales regions. Each region has multiple sales managers. You implement row-level security (RLS) in a data model. You assign the relevant distribution lists to each role.

You have sales reports that enable analysis by region. The sales managers can view the sales records of their region. The sales managers are prevented from viewing records from other regions.

A sales manager changes to a different region. You need to ensure that the sales manager can see the correct sales data. What should you do?`,options:{type:`single`,answers:{A:`From Microsoft Power BI Desktop, edit the Row-Level Security setting for the reports.`,B:`Change the Microsoft Power BI license type of the sales manager.`,C:`Manage the permissions of the underlying dataset.`,D:`Request that the sales manager be added to the correct Azure Active Directory group.`}},answer:`D`,alert:``,explanation:`The RLS roles are assigned to groups (distribution lists), so a user's access is determined by group membership. When a sales manager moves to another region, the manager only needs to be added to the group of the new region (and removed from the old one) in Microsoft Entra ID (Azure AD). The roles and the model do not change.`,incorrects_explanation:`• A: Editing the role definitions changes the filter for every member of the role and is not needed to move one user.
• B: The license type determines which features a user can use, not which rows they can see.
• C: Dataset permissions (Read, Build, Reshare) do not control which RLS role filters apply to a user.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)`},19:{question:`You have a Microsoft Power BI dashboard. The report used to create the dashboard uses an imported dataset from a Microsoft SQL Server data source. The dashboard is shown in the exhibit.

image/PL-300/PL-300-options-19.png

What occurred at 12:03:06 PM?`,options:{type:`single`,answers:{A:`A user pressed F5.`,B:`A new transaction was added to the data source.`,C:`A user added a comment to a tile.`,D:`The dashboard tile cache refreshed.`}},answer:`D`,alert:``,explanation:`The "Refreshed: 12:03:06 PM" label on the tile shows when the tile's cached data was last updated. Dashboard tiles display cached query results, and the Power BI service refreshes the tile cache after a dataset refresh (or on demand via Refresh dashboard tiles).`,incorrects_explanation:`• A: Reloading the browser page shows the cached tiles; it does not refresh the tile cache or change the timestamp.
• B: With an imported dataset, changes in the source are not visible until the dataset is refreshed, so a new transaction does not update the tile.
• C: Comments are a collaboration feature and do not affect the tile data or its refresh time.`,referencies:`Microsoft Learn – Data refresh in Power BI (tile refresh) (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)`},20:{question:`You have a report that contains four pages. Each page contains slicers for the same four fields. Users report that when they select values on a slicer on one page, the visuals are not updated on all the pages.

You need to recommend a solution to ensure that users can select a value once to filter the results on all the pages. What are two possible recommendations to achieve this goal? Each correct answer presents a complete solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Sync the slicers across the pages.`,B:`Replace the slicers with page-level filters.`,C:`Replace the slicers with visual-level filters.`,D:`Create a bookmark for each slicer value.`,E:`Replace the slicers with report-level filters.`}},answer:[`A`,`E`],alert:``,explanation:`Sync slicers lets a slicer selection on one page be applied to the synced slicers on the other pages.

A report-level filter (Filters on all pages) applies the selected value to every visual on every page of the report.`,incorrects_explanation:`• B: Page-level filters only affect the page on which they are defined.
• C: Visual-level filters only affect a single visual.
• D: Bookmarks capture predefined states; they do not let users select any value once and filter all pages.`,referencies:`Microsoft Learn – Slicers in Power BI (sync slicers) (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-slicers)
Microsoft Learn – Add a filter to a report in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter)`},21:{question:`You publish a report to a workspace named Customer Services. The report identifies customers that have potential data quality issues that must be investigated by the customer services department of your company.

You need to ensure that customer service managers can create task lists in Microsoft Excel based on the data. Which report setting should you configure?`,options:{type:`single`,answers:{A:`Don't allow end user to save filters on this report.`,B:`Change default visual interaction from cross highlighting to cross filtering.`,C:`Enable the updated filter pane, and show filters in the visual header for this report.`,D:`Allow users to add comments to this report.`,E:`Choose the type of data you allow your end users to export.`}},answer:`E`,alert:``,explanation:`To build task lists in Excel, managers must be able to export data from the report visuals. The Export data report setting controls whether end users can export summarized data, summarized and underlying data, or no data.`,incorrects_explanation:`• A: Controls whether users can persist their filter selections; it has nothing to do with exporting data.
• B: Controls how visuals interact on the canvas, not data export.
• C: Changes the filtering user interface; it does not enable export to Excel.
• D: Comments are for collaboration and do not allow data to be exported.`,referencies:`Microsoft Learn – Export data from visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-export-data)`},22:{question:`You have a report that contains three pages. One of the pages contains a KPI visualization. You need to filter all the visualizations in the report except for the KPI visualization. Which two actions should you perform? Each correct answer presents part of the solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Add the same slicer to each page and configure Sync slicers.`,B:`Edit the interactions of the KPI visualization.`,C:`Configure a page-level filter.`,D:`Edit the interactions of the slicer that is on the same page as the KPI visualization.`,E:`Configure a report-level filter.`}},answer:[`A`,`D`],alert:``,explanation:`Adding the same slicer to every page and syncing it makes one selection filter the visuals on all three pages.

To exclude the KPI, select the slicer on the KPI's page, choose Edit interactions, and set the interaction with the KPI visual to None. Interactions are defined on the visual that does the filtering (the slicer).`,incorrects_explanation:`• B: Editing the KPI's own interactions controls how the KPI affects other visuals, not how the slicer affects the KPI.
• C: A page-level filter affects only one page, not the whole report.
• E: A report-level filter applies to every visual, and a single visual cannot be excluded from it.`,referencies:`Microsoft Learn – Slicers in Power BI (sync slicers) (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-slicers)
Microsoft Learn – Change how visuals interact in a Power BI report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-visual-interactions)`},23:{question:`You have a CSV file that contains user complaints. The file contains a column named Logged. Logged contains the date and time each complaint occurred. The data in Logged is in the following format: 2018-12-31 at 08:59.

You need to be able to analyze the complaints by the logged date and use a built-in date hierarchy. What should you do?`,options:{type:`single`,answers:{A:`Change the data type of the Logged column to Date.`,B:`Apply a transform to extract the last 11 characters of the Logged column and set the data type of the new column to Date.`,C:`Create a column by example that starts with 2018-12-31 and set the data type of the new column to Date.`,D:`Apply a transform to extract the first 11 characters of the Logged column.`}},answer:`C`,alert:``,explanation:`Because of the literal "at", the Logged values are text that cannot be converted directly to a date. Column from Examples infers the transformation from the sample 2018-12-31 and extracts the date part (the text before " at ").

Setting the new column's data type to Date is required: only Date or Date/Time columns get the built-in (auto date/time) date hierarchy.`,incorrects_explanation:`• A: The conversion fails (errors) because the text contains " at " and is not a recognized date format.
• B: The last 11 characters are "31 at 08:59", which is mostly the time part and cannot be converted to a date.
• D: The extracted value stays a text column (with a trailing space), so no date hierarchy is available.`,referencies:`Microsoft Learn – Add a column from examples in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-add-column-from-example)
Microsoft Learn – Auto date/time guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/auto-date-time)`},24:{question:`You have an Azure SQL database that contains sales transactions. The database is updated frequently. You need to generate reports from the data to detect fraudulent transactions. The data must be visible within five minutes of an update. How should you configure the data connection?`,options:{type:`single`,answers:{A:`Add a SQL statement.`,B:`Set Data Connectivity mode to DirectQuery.`,C:`Set the Command timeout in minutes setting.`,D:`Set Data Connectivity mode to Import.`}},answer:`B`,alert:``,explanation:`With DirectQuery, the data is not imported: each visual queries Azure SQL Database directly, so reports show the current data and changes are visible within minutes without depending on a refresh schedule.`,incorrects_explanation:`• A: A native SQL statement defines which data is retrieved, not how fresh it is.
• C: The command timeout only limits how long a query can run.
• D: Import mode depends on scheduled refreshes (8 per day with Pro, 48 with Premium), which cannot guarantee a five-minute latency.`,referencies:`Microsoft Learn – DirectQuery in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about)
Microsoft Learn – Semantic model modes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand)`},25:{question:`Your company has affiliates who help the company acquire customers. You build a report for the affiliate managers at the company to assist them in understanding affiliate performance. The managers request a visual showing the total sales value of the latest 50 transactions for each affiliate. You have a data model that contains the following tables.

image/PL-300/PL-300-options-25-1.png

You need to develop a measure to support the visual. How should you complete the DAX expression? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.

Revenue Last 50 Transactions =
[Box 1] (
    [Box 2] (Transactions[Amount]),
    [Box 3] (50, Transactions, Transactions[Box 4]
    DESC)
)`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-25-2.png`,answers:{"Box 1":{1:`CALCULATE`,2:`CONCATENATEX`,3:`SUM`,4:`SUMX`,5:`TOPN`},"Box 2":{1:`CALCULATE`,2:`CONCATENATEX`,3:`SUM`,4:`SUMX`,5:`TOPN`},"Box 3":{1:`CALCULATE`,2:`CONCATENATEX`,3:`SUM`,4:`SUMX`,5:`TOPN`},"Box 4":{1:`[TransactionID],`,2:`[Amount],`,3:`[ItemsOrdered],`,4:`[TransactionDate],`}}},answer:{"Box 1":`1`,"Box 2":`3`,"Box 3":`5`,"Box 4":`4`},alert:``,explanation:`The completed measure is:

Revenue Last 50 Transactions =
CALCULATE (
    SUM ( Transactions[Amount] ),
    TOPN ( 50, Transactions, Transactions[TransactionDate], DESC )
)

TOPN returns the 50 rows of Transactions with the most recent TransactionDate (DESC). CALCULATE uses that table as a filter, and SUM(Transactions[Amount]) adds the amounts of those 50 transactions. Because TOPN is evaluated in the current filter context, the result is calculated per affiliate in the visual.`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – TOPN function (DAX) (https://learn.microsoft.com/en-us/dax/topn-function-dax)`},26:{question:`You have sales data in a star schema that contains four tables named Sales, Customer, Date, and Product. The Sales table contains purchase and ship dates. Most often, you will use the purchase date to analyze the data, but you will analyze the data by both dates independently and together.

You need to design an imported dataset to support the analysis. The solution must minimize the model size and the number of queries against the data source. Which data modeling design should you use?`,options:{type:`single`,answers:{A:`Use the Auto Date/Time functionality in Microsoft Power BI and do NOT import the Date table.`,B:`Duplicate the Date query in Power Query and use active relationships between both Date tables.`,C:`On the Date table, use a reference query in Power Query and create active relationships between Sales and both Date tables in the modeling view.`,D:`Create an active relationship between Sales and Date for the purchase date and an inactive relationship for the ship date.`}},answer:`D`,alert:``,explanation:`Date is a role-playing dimension. Keeping a single Date table with an active relationship on the purchase date (the most common analysis) and an inactive relationship on the ship date keeps the model small and requires only one Date query against the source.

Measures that need the ship date activate the inactive relationship with USERELATIONSHIP, for example:

Sales by Ship Date =
CALCULATE (
    [Total Sales],
    USERELATIONSHIP ( Sales[ShipDate], 'Date'[Date] )
)`,incorrects_explanation:`• A: Auto date/time creates a hidden date table for every date column, increasing model size, and it is not recommended when a star schema already has a Date table.
• B: A duplicated query loads a second Date table and runs an additional query against the source, increasing model size.
• C: A referenced query still loads a second physical Date table into the model and is evaluated separately at refresh, increasing size and queries.`,referencies:`Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive)
Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/en-us/dax/userelationship-function-dax)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},27:{question:`You are developing a sales report that will have multiple pages. Each page will answer a different business question. You plan to have a menu page that will show all the business questions.

You need to ensure that users can click each business question and be directed to the page where the question is answered. The solution must ensure that the menu page will work when deployed to any workspace. What should you include on the menu page?`,options:{type:`single`,answers:{A:`Create a text box for each business question and insert a link.`,B:`Create a button for each business question and set the action type to Bookmark.`,C:`Create a Power Apps visual that contains a drop-down list. The drop-down list will contain the business questions.`}},answer:`B`,alert:``,explanation:`Bookmarks are stored inside the report definition, so a button whose action is a bookmark that displays the target page keeps working in any workspace the report is deployed to. (A button with the Page navigation action would also work, but it is not offered.)`,incorrects_explanation:`• A: A hyperlink to a report page contains the workspace and report IDs, so it breaks when the report is deployed to another workspace.
• C: A Power Apps visual adds an unnecessary external dependency and cannot simply navigate between report pages.`,referencies:`Microsoft Learn – Create buttons in Power BI reports (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-buttons)
Microsoft Learn – Create report bookmarks in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-bookmarks)`},28:{question:`You have a line chart that shows the number of employees in a department over time. You need to see the total salary costs of the employees when you hover over a data point. What is a possible way to achieve this goal?`,options:{type:`single`,answers:{A:`Add salary to the tooltips.`,B:`Add salary to the visual filters.`,C:`Add salary to the drillthrough fields.`}},answer:`A`,alert:``,explanation:`Fields added to the Tooltips well of a visual are shown, aggregated for the hovered data point, when the user hovers over it. Adding salary (summed) to the tooltips shows the total salary cost for each point of the line chart.`,incorrects_explanation:`• B: Visual filters restrict the data shown in the visual; they do not add information on hover.
• C: Drillthrough navigates to another page via right-click; it does not show values on hover.`,referencies:`Microsoft Learn – Customize tooltips in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-custom-tooltips)`},29:{question:`You have a report that contains a bar chart and a column chart. The bar chart shows customer count by customer segment. The column chart shows sales by month.

You need to ensure that when a segment is selected in the bar chart, you see which portion of the total sales for the month belongs to the customer segment. How should the visual interactions be set on the column chart when the bar chart is selected?`,options:{type:`single`,answers:{A:`no impact`,B:`highlight`,C:`filter`}},answer:`B`,alert:``,explanation:`Highlight keeps the full monthly columns visible (dimmed) and highlights the portion that belongs to the selected segment, so the segment's share of each month's total sales is visible.`,incorrects_explanation:`• A: No impact leaves the column chart unchanged, so the segment's portion is not shown.
• C: Filter shows only the selected segment's sales and removes the monthly totals, so the proportion cannot be seen.`,referencies:`Microsoft Learn – Change how visuals interact in a Power BI report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-visual-interactions)`},30:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have several reports and dashboards in a workspace. You need to grant all organizational users read access to a dashboard and several reports.

Solution: You create an Azure Active Directory (Microsoft Entra ID) group that contains all the users. You share each report and dashboard to the group.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`Yes. In the Power BI service you can share individual reports and dashboards directly with users and with groups (security groups, mail-enabled security groups, distribution groups and Microsoft 365 groups). Sharing each item with a Microsoft Entra ID group that contains all users gives every member read access to those items.

Publishing an app to the entire organization is usually the recommended way to distribute content broadly, but direct sharing is a supported method that meets the stated goal (assuming the users are properly licensed or the workspace is in a Premium/Fabric capacity).`,incorrects_explanation:`• B: Sharing reports and dashboards with Microsoft Entra ID groups is a standard, supported way to grant read access, so the solution works.`,referencies:`Microsoft Learn – Share Power BI reports and dashboards with coworkers and others (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-share-dashboards)
Microsoft Learn – Ways to share your work in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-how-to-collaborate-distribute-dashboards-reports)`},31:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have several reports and dashboards in a workspace. You need to grant all organizational users read access to a dashboard and several reports.

Solution: You assign all the users the Viewer role to the workspace.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`Yes. The Viewer workspace role grants read-only access to the content in the workspace: users can view and interact with reports and dashboards but cannot create, edit or delete content.

Assigning all users (typically through a group) the Viewer role therefore gives them read access to the dashboard and reports, without granting edit permissions.`,incorrects_explanation:`• B: The Viewer role is designed exactly for read-only access to workspace content, so the solution meets the goal.`,referencies:`Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)
Microsoft Learn – Give users access to workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-give-access-new-workspaces)`},32:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have several reports and dashboards in a workspace. You need to grant all organizational users read access to a dashboard and several reports.

Solution: You enable Included in app for all assets.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`No. Setting Included in app only marks which workspace items will be part of the app. By itself it does not grant access to anyone.

To give the whole organization read access through an app, you must also configure the app audience (for example, Entire organization) and then publish or update the app.`,incorrects_explanation:`• A: Marking items as included in the app does not publish the app or assign any permissions; no access is granted until the app is published to an audience.`,referencies:`Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps)`},33:{question:`You are reviewing a query that produces 10,000 rows in the Power Query Editor.

You need to identify whether a column contains only unique values.

Which two Data Preview options can you use? Each correct answer presents a complete solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Column profile`,B:`Column distribution`,C:`Show whitespace`,D:`Column quality`,E:`Monospace`}},answer:[`A`,`B`],alert:``,explanation:`Column distribution shows, under each column header, the number of distinct and unique values. Column profile opens a pane with detailed column statistics, including the Distinct and Unique counts. A column contains only unique values when the unique (or distinct) count equals the row count.

Both features can be switched from profiling the top 1,000 rows to profiling the entire data set (status bar option), so all 10,000 rows can be evaluated.`,incorrects_explanation:`• C: Show whitespace only makes whitespace and line feed characters visible; it provides no statistics.
• D: Column quality only shows the percentages of Valid, Error and Empty values, not distinct/unique counts.
• E: Monospace only changes the preview font.`,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},34:{question:`You have a Power BI dataset that contains a table named Temperature Readings. Temperature Readings contains the columns shown in the following table.

image/PL-300/PL-300-options-34.png

The table has 12 million rows. All the columns are needed for analysis.

You need to optimize the dataset to decrease the model size. The solution must not affect the precision of the data.

What should you do?`,options:{type:`single`,answers:{A:`Split the DateTime column into separate date and time columns.`,B:`Disable the Power Query load.`,C:`Round the Longitude column to two decimal places.`,D:`Change the data type of the TempCelsius column to Integer.`}},answer:`A`,alert:``,explanation:`A DateTime column with second-level values over 12 million rows has very high cardinality, which compresses poorly in VertiPaq. Splitting it into a Date column and a Time column replaces one high-cardinality column with two much lower-cardinality columns (at most 366 dates per year and 86,400 seconds per day), which compresses far better.

No information is lost, because the original value can be reconstructed from the two columns, so precision is preserved.`,incorrects_explanation:`• B: Disabling the query load removes the table from the model, but all columns are needed for analysis.
• C: Rounding Longitude reduces precision, which is not allowed.
• D: TempCelsius contains decimal values (e.g., 12.5); converting to Integer loses precision.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},35:{question:`You have a Power BI tenant that hosts the datasets shown in the following table.

image/PL-300/PL-300-options-35-1.png

You have the following requirements:

• The export of reports that contain Personally Identifiable Information (PII) must be prevented.
• Data used for financial decisions must be reviewed and approved before use.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`other`,image:`image/PL-300/PL-300-options-35-2.png`,answers:{1:`The Sales dataset requires a sensitivity label.`,2:`The Operations dataset requires a sensitivity label and must be certified.`,3:`The Finance dataset requires a sensitivity label and must be certified.`}},answer:{1:!0,2:!1,3:!1},alert:`Question open to interpretation: the third statement depends on considering that only data with PII requires a sensitivity label. Yes/No/No is kept, which is the most literal reading of the requirements.`,explanation:`Sales – Yes: it contains employee salary data, which is PII. A sensitivity label (with protection that blocks export) is the way to prevent the export of reports containing PII.

Operations – No: environmental sensor data is not PII and is not used for financial decisions, so it needs neither a label nor certification.

Finance – No: the data is used for budget planning and board reports, so it should be certified (reviewed and approved). However, financial transaction data is not PII, so under the stated requirements it does not require a sensitivity label. Because the statement requires both, it is false.`,incorrects_explanation:``,referencies:`Microsoft Learn – Sensitivity labels in Power BI (https://learn.microsoft.com/en-us/power-bi/enterprise/service-security-sensitivity-label-overview)
Microsoft Learn – Endorse your content (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-endorse-content)`},36:{question:`You have a Power BI report that uses a dataset based on an Azure Analysis Services live connection.

You need to ensure that users can use Q&A from the Power BI service for the dataset.

What should you do?`,options:{type:`single`,answers:{A:`From the Power BI service, add an enterprise gateway to the dataset.`,B:`From Power BI Desktop, add synonyms and suggested questions.`,C:`From Power BI Desktop, add a Q&A visual to the report.`,D:`From the Power BI service, select Turn on Q&A for this dataset.`}},answer:`D`,alert:``,explanation:`For datasets that use a live connection to Analysis Services, Q&A is not enabled by default. In the Power BI service, open the dataset (semantic model) settings, expand Q&A and turn on Turn on Q&A for this dataset. Power BI then builds an index of the model metadata that the Q&A engine uses.`,incorrects_explanation:`• A: Azure Analysis Services is a cloud service and does not require a gateway; a gateway does not enable Q&A.
• B: Synonyms and suggested questions improve Q&A results, but they do not enable Q&A for the live-connection dataset.
• C: A Q&A visual only works after Q&A is available for the underlying dataset.`,referencies:`Microsoft Learn – Enable Q&A for live connections in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/service-q-and-a-direct-query)`},37:{question:`In the Power BI service, you create an app workspace that contains several dashboards.

You need to provide a user named user1@contoso.com with the ability to edit and publish dashboards.

What should you do?`,options:{type:`single`,answers:{A:`Modify the members of the app workspace.`,B:`Configure security for the dataset used by the app.`,C:`Share the dashboard, and then modify the Access settings of the dashboard.`,D:`From the app workspace, click Update app, and then configure the Access settings.`}},answer:`A`,alert:``,explanation:`The ability to create, edit and publish content in a workspace comes from the workspace role. Add user1@contoso.com to the workspace with at least the Contributor role (Member if the user must also publish/update the app).`,incorrects_explanation:`• B: Dataset security (RLS) restricts which data users see; it does not grant edit permissions.
• C: Sharing grants read access only; editing permission is not available through dashboard sharing.
• D: App access settings control who can view the published app, not who can edit content in the workspace.`,referencies:`Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},38:{question:`Your organization has a team of power users who recently created 20 Power BI dashboards. The power users share the dashboards with other users in the organization.

When the users attempt to access the dashboards, they receive the error message shown in the exhibit. (Click the Exhibit tab.)

image/PL-300/PL-300-options-38.png

You need to ensure that all the users can access the dashboards.

What should you do first?`,options:{type:`single`,answers:{A:`From the Microsoft Office 365 Admin center, add the Power BI (free) subscription, and then assign a license to each user.`,B:`From the Power BI Admin portal, modify the Privacy Settings.`,C:`From the properties of each dashboard, modify the Share dashboard settings.`,D:`Instruct each user to install Microsoft Office 2016.`}},answer:`A`,alert:`Answer A is kept, but the original explanation described a Pro license error that does not match the exhibit: the actual message indicates that the IT department has turned off self-service sign-up for Power BI, so an administrator must assign the licenses from the Microsoft 365 admin center.`,explanation:`The exhibit says "We can't finish signing you up. Your IT department has turned off signup for Microsoft Power BI." The users do not have a Power BI license, and self-service sign-up is disabled in the tenant, so they cannot obtain one themselves.

The first step is for an administrator to add the Power BI subscription in the Microsoft 365 admin center and assign a license to each user. (In addition, to view content shared from a workspace that is not in a Premium/Fabric capacity, recipients need a Pro or PPU license.)`,incorrects_explanation:`• B: Privacy settings do not control user sign-up or licensing.
• C: The dashboards are already shared; the problem is that users cannot sign up for Power BI.
• D: Power BI is a web service; installing Office has nothing to do with Power BI sign-up or licensing.`,referencies:`Microsoft Learn – Purchase and assign Power BI licenses (https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-purchasing-power-bi-pro)
Microsoft Learn – Enable or disable self-service sign-up and purchasing (https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-disable-self-service)`},39:{question:`You have a Microsoft Excel workbook that contains two tables. From Power BI, you create a dashboard that displays data from the tables. You update the tables each day.

You need to ensure that the visualizations in the dashboard are updated daily.

Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-39.png`,answers:{1:`For each dataset, modify the Schedule Refresh settings.`,2:`Download and install an on-premises data gateway (personal).`,3:`For each dataset, modify the Gateway Connection settings.`,4:`Add subscriptions for the reports.`,5:`Download and install Power BI Desktop.`}},answer:[`2`,`3`,`1`],alert:``,explanation:`The workbook is a local file, so the Power BI service needs a gateway to reach it. A personal-mode on-premises data gateway is enough because only the dataset owner needs to refresh the data.

After installing and signing in to the gateway, configure each dataset's Gateway connection settings to use it, and then configure Scheduled refresh to run daily.

Adding subscriptions only emails snapshots and does not refresh data; Power BI Desktop is not needed to refresh a dataset in the service.`,incorrects_explanation:``,referencies:`Microsoft Learn – Use personal gateways in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-personal-mode)
Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh)`},40:{question:`You embed a Power BI report in a Microsoft SharePoint Online page. A user named User1 can access the SharePoint Online page, but the Power BI web part displays the following error message: "This content isn't available." User1 is unable to view the report.

You verify that you can access the SharePoint Online page and that the Power BI report displays as expected.

You need to ensure that User1 can view the report from SharePoint Online.

What should you do?`,options:{type:`single`,answers:{A:`Publish the app workspace.`,B:`Edit the settings of the Power BI web part.`,C:`Modify the members of the app workspace.`,D:`Share the dashboards in the app workspace.`}},answer:`C`,alert:``,explanation:`The Power BI report web part does not grant access to the report: SharePoint permissions and Power BI permissions are separate. Because the report renders for you, the web part is configured correctly; User1 simply lacks permission on the Power BI report.

Adding User1 to the workspace (for example, with the Viewer role) gives User1 access to the report, so the embedded report can render. User1 also needs an appropriate license unless the workspace is in a Premium/Fabric capacity.`,incorrects_explanation:`• A: Publishing an app does not grant access to User1 unless User1 is in the app audience, and the web part shows the workspace report.
• B: Web part settings only define which report and page are displayed, not who can view it; it already works for you.
• D: The embedded item is a report, not a dashboard; sharing dashboards does not address the report permission directly.`,referencies:`Microsoft Learn – Embed a report web part in SharePoint Online (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-embed-report-spo)
Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},41:{question:`You plan to create a dashboard in the Power BI service that retrieves data from a Microsoft SQL Server database. The dashboard will be shared between the users in your organization.

You need to ensure that the users will see the current data when they view the dashboard.

How should you configure the connection to the data source?`,options:{type:`single`,answers:{A:`Deploy an on-premises data gateway (personal mode). Import the data by using the Import Data Connectivity mode.`,B:`Deploy an on-premises data gateway. Import the data by using the Import Data Connectivity mode.`,C:`Deploy an on-premises data gateway. Import the data by using the DirectQuery Data Connectivity mode.`,D:`Deploy an on-premises data gateway (personal mode). Import the data by using the DirectQuery Data Connectivity mode.`}},answer:`C`,alert:``,explanation:`DirectQuery sends queries to SQL Server when users view or interact with content, so they always see current data. Import mode only shows data as of the last refresh.

DirectQuery to an on-premises source requires the on-premises data gateway in standard mode. The personal-mode gateway supports only Import (refresh) scenarios and cannot be used for DirectQuery or shared by multiple users.`,incorrects_explanation:`• A: Personal mode cannot be shared and Import mode does not provide current data.
• B: Import mode shows data only as of the last scheduled refresh.
• D: The personal-mode gateway does not support DirectQuery.`,referencies:`Microsoft Learn – What is an on-premises data gateway? (https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem)
Microsoft Learn – Use DirectQuery in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-use-directquery)`},42:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have a Microsoft Excel workbook that is saved to Microsoft SharePoint Online. The workbook contains several Power View sheets.

You need to recreate the Power View sheets as reports in the Power BI service.

Solution: From the Power BI service, get the data from SharePoint Online, and then click Connect.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`No. Connect brings the workbook into Power BI as it appears in Excel Online; it does not create a dataset or recreate Power View sheets as Power BI reports.

To recreate Power View sheets as Power BI reports, you must use Import (Import Excel data into Power BI), which creates a dataset from the data model and converts the Power View sheets into reports.`,incorrects_explanation:`• A: Connect only displays the original workbook in Power BI; it does not convert Power View sheets into native reports.`,referencies:`Microsoft Learn – Get data from Excel workbook files (https://learn.microsoft.com/en-us/power-bi/connect-data/service-excel-workbook-files)`},43:{question:`You have a report in Power BI Desktop as shown in the following exhibit.

image/PL-300/PL-300-options-43-1.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-43-2.png`,answers:{"The goal is set by using [answer choice].":{1:`a calculated measure`,2:`a DAX formula`,3:`the Format settings`},"To configure the visualization to display TotalPrice for the Territory of Canada always, you must add the Territory column to [answer choice].":{1:`the Tooltips field`,2:`the Values field`,3:`the Visual level filters field`}}},answer:{"The goal is set by using [answer choice].":`3`,"To configure the visualization to display TotalPrice for the Territory of Canada always, you must add the Territory column to [answer choice].":`3`},alert:``,explanation:`The gauge shows a target of 90.00M, but the Target value field in the Visualizations pane is empty. Therefore, the target was entered as a static value in the Format settings (Gauge axis > Target), not by a measure or DAX formula.

To make this single visual always show TotalPrice for Canada, add Territory as a visual-level filter and select Canada. Tooltips and Values fields do not filter the visual.`,incorrects_explanation:``,referencies:`Microsoft Learn – Radial gauge charts in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-radial-gauge-charts)
Microsoft Learn – Add a filter to a report in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter)`},44:{question:`You are creating reports in Power BI Desktop. The model has the following tables.

image/PL-300/PL-300-options-44-1.png

There is a relationship between the tables.

You plan to publish a report to the Power BI service that displays Order_amount by Order_date by Full_name.

You need to ensure that only the columns required for the report appear in Report View. The solution must minimize the size of the dataset that is published.

How should you configure the columns in Power BI Desktop? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-44-2.png`,answers:{Customer_ID:{1:`From Query Editor, select the column and click Remove Columns.`,2:`From Query Editor, select the column and click Remove Duplicates.`,3:`From Query Editor, select the column and click Remove Other Columns.`,4:`From the model, select the column and click Hide.`},Customer_Photo:{1:`From Query Editor, select the column and click Remove.`,2:`From Query Editor, select the column and click Remove Duplicates.`,3:`From Query Editor, select the column and click Remove Other Columns.`,4:`From the model, select the column and click Hide.`}}},answer:{Customer_ID:`4`,Customer_Photo:`1`},alert:``,explanation:`Customer_ID is needed for the relationship between Order and Customer (to show Order_amount by Full_name), so it cannot be removed. It is not needed in visuals, so hide it in the model so that it does not appear in Report View.

Customer_Photo is not needed at all and is a Binary column. Removing it in Power Query Editor prevents it from being loaded, which reduces the dataset size. Hiding it would keep the data in the model.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Hide fields and tables (Model view) in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-modeling-view)`},45:{question:`You have a report that contains a donut chart and a clustered column chart. Interactions between the visuals use the default settings.

You need to modify the report so that when you select a column in the column chart, the donut chart redraws by using the data from the selected column.

What should you do?`,options:{type:`single`,answers:{A:`Select the column chart and set the donut chart interaction to None.`,B:`Select the column chart and set the donut chart interaction to Filter.`,C:`Select the donut chart and set the column chart interaction to Filter.`,D:`Select the donut chart and set the column chart interaction to None.`}},answer:`B`,alert:``,explanation:`Interactions are configured from the source visual: select the column chart, choose Format > Edit interactions, and then select the Filter icon on the donut chart.

The default interaction for a donut chart is cross-highlight, which dims the non-selected portion. Filter makes the donut chart redraw using only the data from the selected column.`,incorrects_explanation:`• A: None stops the donut chart from reacting to selections in the column chart.
• C: This reverses source and target: selections in the donut chart would filter the column chart.
• D: Wrong source visual and wrong interaction type.`,referencies:`Microsoft Learn – Change how visuals interact in a Power BI report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-visual-interactions)`},46:{question:`You have the Power BI dashboard shown in the Dashboard exhibit. (Click the Dashboard tab.)

[Dashboard exhibit not available in the source.]

You need to ensure that when users view the dashboard on a mobile device, the dashboard appears as shown in the Mobile exhibit. (Click the Mobile tab.) [Mobile exhibit not available in the source.]

What should you do? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.

[Answer area not available in the source.]`,options:{type:`hotspot`,subtype:`table`,answers:{"Layout to edit":{1:`The dashboard mobile layout (Edit > Mobile layout / phone view)`},"Change to make":{1:`Resize and reposition the Total Sales and Total Quantity tiles so they appear side by side at the top`}}},answer:{"Layout to edit":`1`,"Change to make":`1`},alert:`The images of the exhibit and the answer area could not be extracted from the PDF; the answer has been reconstructed from the original explanation (edit the mobile layout of the dashboard and resize/move the Total Sales and Total Quantity tiles).`,explanation:`To change how a dashboard looks on phones, edit the dashboard's mobile layout in the Power BI service (Edit > Mobile layout). The mobile layout is separate from the web layout, so changes there do not affect the dashboard in a browser.

In the mobile layout you can resize, reorder and unpin tiles. According to the original explanation, the Mobile exhibit shows the Total Sales and Total Quantity tiles side by side at the top, so you resize and move those tiles to match.`,incorrects_explanation:``,referencies:`Microsoft Learn – Optimize a dashboard for mobile phones (https://learn.microsoft.com/en-us/power-bi/create-reports/service-create-dashboard-mobile-phone)`},47:{question:`A business intelligence (BI) developer creates a dataflow in Power BI that uses DirectQuery to access tables from an on-premises Microsoft SQL Server. The Enhanced Dataflows Compute Engine is turned on for the dataflow.

You need to use the dataflow in a report. The solution must meet the following requirements:

• Minimize online processing operations.
• Minimize calculation times and render times for visuals.
• Include data from the current year, up to and including the previous day.

What should you do?`,options:{type:`single`,answers:{A:`Create a dataflows connection that has Import mode selected and schedule a daily refresh.`,B:`Create a dataflows connection that has DirectQuery mode selected.`,C:`Create a dataflows connection that has DirectQuery mode selected and configure a gateway connection for the dataset.`,D:`Create a dataflows connection that has Import mode selected and create a Microsoft Power Automate solution to refresh the data hourly.`}},answer:`A`,alert:``,explanation:`Import mode loads the dataflow data into the in-memory VertiPaq engine, so visuals are calculated and rendered quickly and queries are not sent to the dataflow or the source during report interaction, minimizing online processing.

Because the data only needs to be current up to the previous day, a scheduled daily refresh is sufficient.`,incorrects_explanation:`• B: DirectQuery sends a query for every visual interaction, increasing online processing and render times.
• C: Still DirectQuery; also, the gateway is needed by the dataflow to reach the on-premises source, not by the dataset connecting to the dataflow.
• D: Hourly refreshes add unnecessary processing; data up to the previous day only needs a daily refresh.`,referencies:`Microsoft Learn – Use DirectQuery with dataflows (https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-directquery)
Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh)`},48:{question:`You have a Power BI table named Customer that contains a field named Email Address.

You discover that multiple records contain the same email address.

You need to create a calculated column to identify which records have duplicate email addresses.

How should you complete the DAX expression for the calculated column? To answer, drag the appropriate values to the correct targets. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.

NOTE: Each correct selection is worth one point.

Count Email =
VAR Email = [Email Address]
RETURN
    [Target 1] (
        [Target 2] (Customer),
        [Target 3] (Customer),
        Customer[Email Address] = Email
    )`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-48.png`,answers:{1:`ALL`,2:`CALCULATE`,3:`COUNTROWS`,4:`EVALUATE`,5:`SUM`,6:`SUMX`}},answer:{"Target 1":`2`,"Target 2":`3`,"Target 3":`1`},alert:``,explanation:`The completed calculated column is:

Count Email =
VAR Email = [Email Address]
RETURN
    CALCULATE(
        COUNTROWS(Customer),
        ALL(Customer),
        Customer[Email Address] = Email
    )

The variable stores the current row's email. CALCULATE evaluates COUNTROWS(Customer) in a modified filter context: ALL(Customer) removes the filter created by context transition from the current row, and Customer[Email Address] = Email keeps only rows with the same email. A result greater than 1 identifies a duplicate email address.`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – ALL function (DAX) (https://learn.microsoft.com/en-us/dax/all-function-dax)
Microsoft Learn – COUNTROWS function (DAX) (https://learn.microsoft.com/en-us/dax/countrows-function-dax)`},49:{question:`You have two Power BI reports named ReportA and ReportB that each uses a distinct color palette.

You are creating a Power BI dashboard that will include two visuals from each report.

You need to use a consistent dark theme for the dashboard. The solution must preserve the original colors of the reports.

Which two actions should you perform? Each correct answer presents part of the solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Upload a snapshot.`,B:`Select the dark dashboard theme.`,C:`Turn on tile flow.`,D:`When pinning visuals to the dashboard, select Use destination theme.`,E:`For the browser, set the color preference to dark mode.`}},answer:[`B`,`D`],alert:`The wording is somewhat ambiguous ("preserve the original colors of the reports"); it is interpreted as meaning that the source reports are not modified and only the dashboard tiles adopt the dark theme.`,explanation:`First, apply the built-in Dark dashboard theme to the dashboard. Then, when pinning each visual, choose Use destination theme in the Pin to dashboard dialog so that the tile adopts the dashboard's theme.

Use destination theme only changes how the tile is rendered on the dashboard; the source reports keep their original color palettes, which satisfies the requirement to preserve the reports' colors.`,incorrects_explanation:`• A: A snapshot is a static image and does not apply a consistent theme.
• C: Tile flow only arranges tiles in the top-left corner; it has nothing to do with colors.
• E: A browser color preference does not change the dashboard theme.`,referencies:`Microsoft Learn – Use dashboard themes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-themes)
Microsoft Learn – Pin a tile to a Power BI dashboard from a report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-pin-tile-from-report)`},50:{question:`You have a dataset that contains revenue data from the past year.

You need to use anomaly detection in Power BI to show anomalies in the dataset.

What should you configure? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"Chart type":{1:`Line`,2:`Pie`,3:`Treemap`},"Chart configuration":{1:`Select the Show value as option`,2:`Enable Cross-report drill-through`,3:`Populate the axis with a date field`}}},answer:{"Chart type":`1`,"Chart configuration":`3`},alert:``,explanation:`Anomaly detection is available only for line charts that have time-series data (a date or datetime field) on the X-axis. Pie charts and treemaps show proportions and hierarchies, not trends over time.

Show value as and cross-report drill-through are unrelated to anomaly detection.`,incorrects_explanation:``,referencies:`Microsoft Learn – Anomaly detection (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-anomaly-detection)`},51:{question:`You have a Power BI workspace that contains a single-page report named Sales.

You need to add all the visuals from Sales to a dashboard. The solution must ensure that additional visuals added to the page are added automatically to the dashboard.

Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-51.png`,answers:{1:`Pin the page.`,2:`Open the Sales report.`,3:`Open Power BI Desktop.`,4:`Pin each visual.`,5:`Open powerbi.com.`,6:`Create a new report.`}},answer:[`5`,`2`,`1`],alert:``,explanation:`Dashboards exist only in the Power BI service, so you start at powerbi.com, open the Sales report, and pin the entire report page as a live tile.

A pinned live page stays in sync with the report page, so visuals that are added to the page later appear on the dashboard automatically. Pinning each visual individually would not include future visuals.`,incorrects_explanation:``,referencies:`Microsoft Learn – Pin a report page to a Power BI dashboard (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-pin-live-tile-from-report)`},52:{question:`You need to create a visual that enables the ad hoc exploration of data as shown in the following exhibit.

image/PL-300/PL-300-options-52.png

Which type of visual should you use?`,options:{type:`single`,answers:{A:`Q&A`,B:`decomposition tree`,C:`smart narrative`,D:`key influencers`}},answer:`B`,alert:``,explanation:`The exhibit shows a decomposition tree: the Sales measure is broken down by Product Category, then Supplier, then Customer Country. The decomposition tree aggregates a measure and lets users drill into dimensions in any order, which makes it ideal for ad hoc exploration and root cause analysis.`,incorrects_explanation:`• A: Q&A generates visuals from natural-language questions; it does not produce this hierarchical tree.
• C: Smart narrative produces a text summary of insights.
• D: Key influencers identifies factors that drive a metric; it does not decompose a measure across dimensions.`,referencies:`Microsoft Learn – Create and view decomposition tree visuals in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-decomposition-tree)`},53:{question:`You are creating a Power BI report by using Power BI Desktop.

You need to include a visual that shows trends and other useful information automatically. The visual must update based on selections in other visuals.

Which type of visual should you use?`,options:{type:`single`,answers:{A:`key influencers`,B:`decomposition tree`,C:`Q&A`,D:`smart narrative`}},answer:`D`,alert:``,explanation:`The smart narrative visual automatically generates a text summary of the key trends and insights in the report or visual. The summary is dynamic: the generated text updates when users cross-filter or select data in other visuals.`,incorrects_explanation:`• A: Key influencers explains the drivers of a specific metric; it does not summarize trends automatically.
• B: The decomposition tree is for interactive drill-down/root cause analysis, not automatic summaries.
• C: Q&A answers natural-language questions typed by users; it does not automatically show trends.`,referencies:`Microsoft Learn – Create smart narrative summaries (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-smart-narrative)`},54:{question:`You have a Power BI report that uses row-level security (RLS).

You need to transfer RLS membership maintenance to an Azure network security team. The solution must NOT provide the Azure network security team with the ability to manage reports, datasets, or dashboards.

What should you do?`,options:{type:`single`,answers:{A:`Add the Azure network security team as members of the RLS role.`,B:`Instruct the Azure network security team to create security groups. Configure RLS to use the groups.`,C:`Configure custom instructions for the Request access feature that instructs users to contact the Azure network security team.`,D:`Grant the Read and Build permissions for the Power BI datasets to the Azure network security team.`}},answer:`B`,alert:``,explanation:`RLS roles in the Power BI service can have Microsoft Entra ID security groups as members. If the security team creates and owns the security groups, and those groups are assigned to the RLS roles, the team can maintain RLS membership by managing group membership in Microsoft Entra ID.

The team needs no permissions in Power BI, so it cannot manage reports, datasets or dashboards.`,incorrects_explanation:`• A: Being a member of an RLS role only filters the data the team sees; it does not let them maintain role membership.
• C: Request access instructions only redirect users; someone with Power BI permissions would still have to update RLS membership.
• D: Read and Build permissions allow viewing and building content but do not allow managing RLS membership.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)`},55:{question:`You have a Power BI workspace named BI Data that contains a dataset named BI Finance.

You have the Build permission for the BI Finance dataset, but you do NOT have permissions for the workspace.

You need to connect to BI Finance and create a report.

Which actions should you perform? Each correct answer presents a complete solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`From the Power BI service, create a dataflow to the dataset by using DirectQuery.`,B:`From Power BI Desktop, connect to a Dataverse data source.`,C:`From the Power BI service, create a new report and select a published dataset.`,D:`From Power BI Desktop, connect to a shared dataset.`}},answer:[`C`,`D`],alert:``,explanation:`Build permission lets you create new content on a shared dataset (semantic model) without any workspace role.

You can create a report in the Power BI service by picking the published dataset, or connect from Power BI Desktop to the shared dataset (Power BI semantic models / OneLake data hub), which creates a live connection for building the report.`,incorrects_explanation:`• A: Dataflows ingest and transform data from sources; you cannot create a dataflow on top of a Power BI dataset to build a report.
• B: Dataverse is a different data source, not the Power BI dataset.`,referencies:`Microsoft Learn – Build permission for shared semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-build-permissions)
Microsoft Learn – Create reports based on semantic models from different workspaces (https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-discover-across-workspaces)`},56:{question:`You have a Power BI report named Report1 and a dashboard named Dashboard1. Report1 contains a line chart named Sales by month.

You pin the Sales by month visual to Dashboard1.

In Report1, you change the Sales by month visual to a bar chart.

You need to ensure that the bar chart displays on Dashboard1.

What should you do?`,options:{type:`single`,answers:{A:`Refresh the dataset used by Report1 and Dashboard1.`,B:`Select Refresh visuals for Dashboard1.`,C:`Edit the details for the dashboard tile of Dashboard1.`,D:`Pin the Sales by month bar chart to Dashboard1.`}},answer:`D`,alert:``,explanation:`A pinned visual tile keeps the visual type and formatting it had when it was pinned. Its data refreshes, but changes to the visual in the report (such as changing a line chart to a bar chart) are not propagated to the tile. To show the bar chart, pin the updated visual to the dashboard again.`,incorrects_explanation:`• A: A dataset refresh updates the data but not the visual type of the tile.
• B: Refreshing dashboard tiles re-queries data but keeps the pinned visual type.
• C: Tile details only change properties such as title, subtitle and link, not the visual type.`,referencies:`Microsoft Learn – Pin a tile to a Power BI dashboard from a report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-pin-tile-from-report)
Microsoft Learn – Introduction to dashboards for Power BI designers (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards)`},57:{question:`You have a Power BI report that contains five pages. Pages 1 to 4 are visible and page 5 is hidden.

You need to create a solution that will enable users to quickly navigate from the first page to all the other visible pages. The solution must minimize development and maintenance effort as pages are added to the report.

What should you do first?`,options:{type:`single`,answers:{A:`Add a blank button to page 1.`,B:`Add a bookmark navigation button to page 1.`,C:`Create a bookmark for each page.`,D:`Add a page navigation button to page 1.`}},answer:`D`,alert:``,explanation:`The page navigator (Insert > Buttons > Navigator > Page navigator) automatically creates one button for each visible page. Hidden pages are excluded by default, and the navigator updates automatically when pages are added, renamed, reordered or hidden, so maintenance effort is minimal.

Adding the page navigation button to page 1 is the first and only step required.`,incorrects_explanation:`• A: A blank button must be configured manually for each page, and a new button is needed for each new page.
• B: A bookmark navigator requires bookmarks to exist first and must be maintained as pages are added.
• C: Bookmarks for each page must be created and maintained manually; the page navigator needs no bookmarks.`,referencies:`Microsoft Learn – Create page and bookmark navigators (https://learn.microsoft.com/en-us/power-bi/create-reports/button-navigators)`},58:{question:`You have a report in Power BI Desktop. You add a key influencers visual as shown in the exhibit. (Click the Exhibit tab.)

image/PL-300/PL-300-options-58-1.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-58-2.png`,answers:{"Identifying additional factors that increase attrition can be achieved by [answer choice].":{1:`turning on Cross-report`,2:`adding more fields to Explain by`,3:`adding more fields to Expand by`,4:`moving fields from Explain by to Expand by`},"Employee attrition is [answer choice] times greater when employees work overtime.":{1:`0.11`,2:`.2`,3:`1`,4:`3`}}},answer:{"Identifying additional factors that increase attrition can be achieved by [answer choice].":`2`,"Employee attrition is [answer choice] times greater when employees work overtime.":`4`},alert:`The original explanation did not belong to this question (it talked about "Rating" and "Theme is Family") and there was no answer. According to the exhibit, more fields must be added to "Explain by", and attrition is about 3 times greater with overtime (0.30 / 0.10); 0.2 is the absolute increase, not the multiplying factor.`,explanation:`The key influencers visual analyzes the field in Analyze (Attrition) using the fields in Explain by as candidate factors. To find additional factors that increase attrition, add more fields to Explain by. Expand by only changes the level at which a measure/summarized analysis is performed, and Cross-report relates to drill-through.

The column chart shows an average attrition of about 0.30 when OverTime is Yes, compared to about 0.10 when OverTime is No (the dotted line). 0.30 / 0.10 ≈ 3, so attrition is about three times greater for employees who work overtime. The value 0.2 shown in the bubble is the absolute increase in average attrition, not a ratio.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create key influencers visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-influencers)`},59:{question:`What is the minimum number of Power BI datasets needed to support the reports?`,options:{type:`single`,answers:{A:`a single imported dataset`,B:`two imported datasets`,C:`two DirectQuery datasets`,D:`a single DirectQuery dataset`}},answer:`A`,alert:``,explanation:`All of Litware's reporting requirements (sales by region, weekly sales and returns, sales versus targets, transaction counts, month formatting, filtering by sales month and ship month) can be met by one well-designed star-schema model. A single imported dataset (semantic model) can be shared by all the reports, giving one authoritative model that is easy to maintain.

Import mode is appropriate because there is no real-time requirement, and it uses the in-memory VertiPaq engine for fast queries. Requirements such as row-level security for sales managers and role-playing dates (sales month vs. ship month) are all supported within one model.`,incorrects_explanation:`• B: Two datasets are not the minimum; a single model can support all the reports.
• C: Nothing requires real-time data or DirectQuery, and two datasets are not the minimum.
• D: DirectQuery is unnecessary without a real-time or data-volume requirement and usually performs worse than Import.`,referencies:`Microsoft Learn – Semantic model modes in the Power BI service (https://learn.microsoft.com/power-bi/connect-data/service-dataset-modes-understand)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/power-bi/guidance/star-schema)`},60:{question:`You are using the key influencers visual to identify which factors affect the quantity of items sold in an order. You add the following fields to the Explain By field:

• Customer Country
• Product Category
• Supplier Country
• Sales Employee
• Supplier Name
• Product Name
• Customer City

The key influencers visual returns the results shown in the following exhibit.

image/PL-300/PL-300-options-60.png

What can you identify from the visual?`,options:{type:`single`,answers:{A:`Customers in Austria order 18.8 more units than the average order quantity.`,B:`Customers in Boise order 20.37 percent more than the average order quantity.`,C:`Product Category positively influences the quantity per order.`,D:`Customers in Cork order lower quantities than average.`}},answer:`A`,alert:``,explanation:`The visual analyzes what influences Quantity Per Order to increase. For a numeric target, the bubble shows the absolute change in the average of the metric when the influencer applies, compared with all other data points. The influencer "Customer Country is Austria" shows 18.8, meaning that orders from Austria have, on average, 18.8 more units per order than the rest.`,incorrects_explanation:`• B: 20.37 for Boise is an absolute increase in units, not a percentage.
• C: Product Category does not appear as a key influencer, so no conclusion can be drawn about it.
• D: In the column chart, Cork's average quantity per order (about 30) is above the average line (23.70), so Cork customers order more, not less, than average.`,referencies:`Microsoft Learn – Create key influencers visualizations (https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-influencers)`},61:{question:`You need to create a Power BI report. The first page of the report must contain the following two views:

• Sales By Postal Code
• Sales by Month

Both views must display a slicer to select a value for a field named Chain. The Sales By Postal Code view must display a map visual as shown in the following exhibit.

image/PL-300/PL-300-options-61-1.png

The Sales By Month view must display a column chart visual as shown in the following exhibit.

image/PL-300/PL-300-options-61-2.png

Users must be able to switch between the views by using buttons on the report page. The selected Chain field must be maintained when switching between views.

What is the minimum number of bookmarks required, and which property should you apply to each bookmark? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-61-3.png`,answers:{"Minimum number of bookmarks":{1:`1`,2:`2`,3:`3`,4:`4`},Property:{1:`Data`,2:`Display`,3:`Current page`}}},answer:{"Minimum number of bookmarks":`2`,Property:`2`},alert:``,explanation:`Two bookmarks are needed: one that shows the map (and hides the column chart) and one that shows the column chart (and hides the map). Each button is linked to one bookmark.

Each bookmark should apply only the Display property (visibility of visuals in the Selection pane). The Data property must be cleared so that the bookmark does not capture or reapply filters and slicer states; that way the Chain selection the user made is kept when switching between views. Current page is irrelevant because both views are on the same page.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create page and bookmark navigators / bookmarks in Power BI Desktop (https://learn.microsoft.com/power-bi/create-reports/desktop-bookmarks)`},62:{question:`You have a Microsoft Excel file on a file server. You create a Power BI report and import a table from the Excel file. You publish the report.

You need to ensure that the data refreshes every four hours. What should you do first?`,options:{type:`single`,answers:{A:`Upload the Excel file to a Power BI workspace.`,B:`Create a subscription to the report.`,C:`Deploy an on-premises data gateway.`,D:`Edit the data source credentials.`}},answer:`C`,alert:``,explanation:`The Power BI service cannot reach a file on an on-premises file server directly. An on-premises data gateway must be installed and the file data source configured on it before a scheduled refresh (for example, every four hours) can run. Deploying the gateway is therefore the first step.`,incorrects_explanation:`• A: Uploading a copy changes the source; it does not refresh from the existing on-premises file.
• B: Subscriptions email report snapshots; they do not refresh data.
• D: Credentials for an on-premises source are configured on the gateway data source, after the gateway exists.`,referencies:`Microsoft Learn – What is an on-premises data gateway? (https://learn.microsoft.com/data-integration/gateway/service-gateway-onprem)
Microsoft Learn – Data refresh in Power BI (https://learn.microsoft.com/power-bi/connect-data/refresh-data)`},63:{question:`You have a dataset that is used infrequently and refreshes every hour. You receive a notification that the refresh was disabled due to inactivity.

Which two actions will cause the scheduled refresh to resume? Each correct answer presents a complete solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Enable query caching for the dataset.`,B:`Import the dataset to Microsoft Excel.`,C:`From the Power BI service, open a dashboard that uses the dataset.`,D:`From the Power BI service, open a report that uses the dataset.`,E:`From PowerShell, run the Get-PowerBIReport cmdlet.`}},answer:[`C`,`D`],alert:``,explanation:`In shared capacity, Power BI pauses the scheduled refresh of a semantic model after two months of inactivity. A model is considered inactive when no user has visited any dashboard or report built on it. To resume the schedule, visit a report or dashboard built on the model.`,incorrects_explanation:`• A: Query caching is a performance setting, not user activity on the model.
• B: The documented way to resume the schedule is visiting a report or dashboard in the service.
• E: Get-PowerBIReport only retrieves report metadata; it is not a report visit.`,referencies:`Microsoft Learn – Data refresh in Power BI (https://learn.microsoft.com/power-bi/connect-data/refresh-data)
Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/power-bi/connect-data/refresh-scheduled-refresh)`},64:{question:`In Power BI Desktop, you are creating a report that will contain three pages. You need to create a custom tooltip page and prepare the page for use.

Which three actions should you perform? Each correct answer presents part of the solution.`,options:{type:`multiple`,answers:{A:`Configure filters on the target visual.`,B:`For the target page, set Allow use as tooltip to On.`,C:`Add and configure visuals on the tooltip page.`,D:`For the tooltip page, set Allow use as tooltip to On.`,E:`For the tooltip page, configure filters.`}},answer:[`C`,`D`,`E`],alert:``,explanation:`To create a report page tooltip: create a page, set Allow use as tooltip to On in the page's Page information settings, add and configure the visuals to show in the tooltip, and add the fields the tooltip should be filtered by to the Tooltips well (the tooltip page's filters). Power BI then shows the tooltip page when users hover over visuals that use those fields.`,incorrects_explanation:`• A: The tooltip page is filtered automatically by the data point's context; you don't configure filters on the target visual.
• B: Allow use as tooltip is set on the tooltip page, not on the page that contains the target visual.`,referencies:`Microsoft Learn – Create tooltips based on report pages (https://learn.microsoft.com/power-bi/create-reports/desktop-tooltips)`},65:{question:`You have a Power BI model that contains a table named Date. The Date table contains the following columns:

• Date
• Fiscal Year
• Fiscal Quarter
• Month Name
• Calendar Year
• Week Number
• Month Number
• Calendar Quarter

You need to create a calculated table based on the Date table. The calculated table must contain only unique combinations of values for Calendar Year, Calendar Quarter, and Calendar Month.

Which DAX function should you include in the table definition?`,options:{type:`single`,answers:{A:`DATATABLE`,B:`ADDCOLUMNS`,C:`SUMMARIZE`,D:`CALCULATE`}},answer:`C`,alert:``,explanation:`SUMMARIZE returns a table with one row for each distinct combination of the group-by columns, so it produces exactly the unique combinations required:

Calendar Periods =
SUMMARIZE (
    'Date',
    'Date'[Calendar Year],
    'Date'[Calendar Quarter],
    'Date'[Month Name]
)`,incorrects_explanation:`• A: DATATABLE declares a static inline table; it does not derive values from an existing table.
• B: ADDCOLUMNS adds calculated columns to a table but does not group rows into unique combinations.
• D: CALCULATE evaluates an expression in a modified filter context; it does not group a table.`,referencies:`Microsoft Learn – SUMMARIZE function (DAX) (https://learn.microsoft.com/dax/summarize-function-dax)`},66:{question:`In Power BI Desktop, you have a dataset that contains a table. You create a table visual on a Power BI report page as shown in the following exhibit.

image/PL-300/PL-300-options-66.png

You need to configure the visual to display the referenced image instead of the URL in the Plant Image column. What should you do?`,options:{type:`single`,answers:{A:`Set the Data category of the Plant Image field to Image URL.`,B:`Set the Data type of the Plant Image field to Binary.`,C:`Set the Data category of the Plant Image field to Web URL.`,D:`From the Formatting tab, select Values, and then set URL icons to On for the table.`}},answer:`A`,alert:``,explanation:`To show images in a table, matrix, slicer or card, select the column that contains the image URLs and, on the Column tools ribbon, set Data category to Image URL. Power BI then renders the image instead of the URL text.`,incorrects_explanation:`• B: The column holds URL text, not image bytes; Binary columns cannot be displayed in visuals.
• C: Web URL renders a clickable hyperlink, not the image.
• D: URL icon only replaces a web URL with a link icon; it doesn't render images.`,referencies:`Microsoft Learn – Display images in a table, matrix, or slicer in a report (https://learn.microsoft.com/power-bi/create-reports/power-bi-images-tables)
Microsoft Learn – Data categorization in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-data-categorization)`},67:{question:`You have a Power BI report. The report contains a line chart that displays sales data for several regions.

You need to add an element to the report that will enable users to filter the sales data to include only a selected region.

Which two elements achieve the goal? Each correct answer presents a complete solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`a slicer visual`,B:`a drillthrough filter`,C:`a table visual`,D:`a card visual`,E:`a Key Performance Indicator (KPI) visual`}},answer:[`A`,`C`],alert:``,explanation:`A slicer on Region is the standard on-canvas filter. A table visual that lists regions also works: by default, selecting a row cross-filters (or cross-highlights) the other visuals on the page, so the line chart is filtered to the selected region (the interaction can be set to Filter).`,incorrects_explanation:`• B: A drillthrough filter navigates to another page; it does not filter the line chart on the current page.
• D: A card shows a single value and offers no region selection to filter other visuals.
• E: A KPI visual shows a single metric versus a target and can't be used to pick a region.`,referencies:`Microsoft Learn – Slicers in Power BI (https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-slicers)
Microsoft Learn – Change how visuals interact in a Power BI report (https://learn.microsoft.com/power-bi/create-reports/service-reports-visual-interactions)`},68:{question:`You plan to use Power BI to create a quarterly profit report that meets the following requirements:

• Emphasizes the percentage of total profits contributed by each product category in dollars and as a percentage
• Compares profit margins across sales regions

Which type of visual should you use for each requirement? To answer, drag the appropriate visuals to the correct requirements. Each visual may be used once, more than once, or not at all.

NOTE: Each correct selection is worth one point.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-68.png`,answers:{1:`Area chart`,2:`Funnel chart`,3:`Multi-row card`,4:`Pie chart`,5:`Stacked bar chart`}},answer:{"Emphasizes the percentage of total profits contributed by each product category in dollars and as a percentage":`4`,"Compares profit margins across sales regions":`5`},alert:``,explanation:`A pie chart shows a part-to-whole relationship: each slice is a category's share of total profit, and data labels can show both the value and the percentage of total.

A bar chart is the best choice for comparing a value across discrete categories such as sales regions; the stacked bar chart is the only bar-type option available.`,incorrects_explanation:``,referencies:`Microsoft Learn – Visualization types in Power BI (https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a)`},69:{question:`You plan to use Power BI to create sales invoices for customers. The solution must meet the following requirements:

• Sales invoices must be exported in a PDF format.
• The PDF exports must show all columns and rows clearly.

What should you create?`,options:{type:`single`,answers:{A:`a paginated report that contains a table`,B:`an interactive report that contains a matrix`,C:`a dashboard that contains a table`,D:`an interactive report that contains a table`}},answer:`A`,alert:``,explanation:`Paginated reports are designed for printing and PDF export (pixel-perfect documents such as invoices). A table in a paginated report grows across as many pages as needed, so every row and column is rendered in the PDF.`,incorrects_explanation:`• B: Exporting an interactive report page captures only what is visible; matrix rows that need scrolling are not exported.
• C: Dashboards are for monitoring at a glance and aren't designed for multi-page document output.
• D: A table in an interactive report exports only the visible rows, not all of them.`,referencies:`Microsoft Learn – What are paginated reports in Power BI? (https://learn.microsoft.com/power-bi/paginated-reports/paginated-reports-report-builder-power-bi)
Microsoft Learn – When to use paginated reports in Power BI (https://learn.microsoft.com/power-bi/guidance/report-paginated-or-power-bi)`},70:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals.

You have a source that contains a column. The column contains case-sensitive data. You have a Power BI semantic model in DirectQuery mode. You connect to the model and discover that it contains undefined values and errors.

You need to resolve the issue.

Solution: You change the semantic model mode.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:`Question from a series with several solutions; the correct solution in the series is to normalize the casing and add an index key at the source. Changing the mode does not resolve the difference in case sensitivity, so "No" is kept.`,explanation:`The Power BI (VertiPaq/Analysis Services) engine compares text case-insensitively, while the source is case-sensitive. Values that differ only in case (for example, "ABC" and "abc") are therefore treated inconsistently, which causes unexpected or undefined values and errors.

Changing the storage mode does not fix this: in Import mode the engine is still case-insensitive, so the values would be collapsed or cause duplicate-key failures. The issue must be fixed at the data level, for example by normalizing casing in the source or adding a unique index key.`,incorrects_explanation:`• A: Changing the storage mode doesn't remove the case-sensitivity mismatch between the source and the Power BI engine.`,referencies:`Microsoft Learn – DirectQuery in Power BI (https://learn.microsoft.com/power-bi/connect-data/desktop-directquery-about)
Microsoft Learn – Use composite models / storage mode in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-storage-mode)`},71:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals.

You have a Power BI data model that imports a date table and a sales table from an Azure SQL database data source. The sales table has the following date foreign keys:

• Due Date
• Order Date
• Delivery Date

You need to support the analysis of sales over time based on all three dates at the same time.

Solution: From the Data pane, you rename the date table as Due Date. You use a DAX expression to create Order Date and Delivery Date as calculated tables. You create active relationships between the sales table and each date table.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`This implements the role-playing dimension pattern with one date table per role. Calculated tables such as Order Date = 'Due Date' copy the date table, and each copy has its own active relationship to the corresponding foreign key in the sales table.

Because every relationship is active and independent, users can filter and group by due date, order date and delivery date at the same time in the same report.`,incorrects_explanation:`• B: Creating one table per role-playing date with an active relationship each is a documented, valid design.`,referencies:`Microsoft Learn – Relationship guidance: active vs inactive relationships (https://learn.microsoft.com/power-bi/guidance/relationships-active-inactive)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/power-bi/guidance/star-schema)`},72:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals.

You have a Power BI data model that imports a date table and a sales table from an Azure SQL database data source. The sales table has the following date foreign keys:

• Due Date
• Order Date
• Delivery Date

You need to support the analysis of sales over time based on all three dates at the same time.

Solution: You create measures that use the USERELATIONSHIP DAX function to filter sales on the inactive relationships between the sales table and the date table.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:`The original gave "Yes". Microsoft guidance indicates that, to analyze the three dates at the same time (filtering by several dates simultaneously), a date table per role with active relationships is needed; USERELATIONSHIP only activates a relationship within a measure, so the answer is "No". A paragraph from another question that had been mixed into the question text has also been removed.`,explanation:`With a single date table, only one relationship (for example, Order Date) can be active; USERELATIONSHIP activates another relationship only inside a specific measure. Each measure therefore still slices sales by one date role at a time through the same date table.

It is not possible to filter by two or three different dates simultaneously (for example, orders placed in January that were delivered in February), because there is only one set of date columns to filter. Analyzing all three dates at the same time requires a separate date table per role, each with an active relationship.`,incorrects_explanation:`• A: USERELATIONSHIP measures let you compare measures by different date roles, but you can't filter on all three dates simultaneously with one date table.`,referencies:`Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/dax/userelationship-function-dax)
Microsoft Learn – Relationship guidance: active vs inactive relationships (https://learn.microsoft.com/power-bi/guidance/relationships-active-inactive)`},73:{question:`You create a Power BI report named Summary1. You discover that Summary1 is slow. You run Performance analyzer to identify performance metrics for Summary1.

Which two metrics display the execution duration in Performance analyzer? Each correct answer presents part of the solution.

NOTE: Each correct answer is worth one point.`,options:{type:`multiple`,answers:{A:`Top Operations`,B:`Dependencies`,C:`Server requests`,D:`DAX query`,E:`Visual display`}},answer:[`D`,`E`],alert:``,explanation:`For each visual, Performance analyzer reports the duration of three categories: DAX query (time from sending the query to receiving results from the Analysis Services engine), Visual display (time to render the visual, including retrieving images and geocoding), and Other (preparing queries, waiting for other visuals, background processing). Of the options listed, DAX query and Visual display are duration metrics.`,incorrects_explanation:`• A: Top Operations is not a category in Performance analyzer.
• B: Dependencies is not a duration metric; time waiting for other visuals falls under Other.
• C: Server requests is not a Performance analyzer category; the query time is reported as DAX query.`,referencies:`Microsoft Learn – Use Performance Analyzer to examine report element performance (https://learn.microsoft.com/power-bi/create-reports/desktop-performance-analyzer)`},74:{question:`You attempt to use Power Query Editor to create a custom column and receive the error message shown in the following exhibit.

image/PL-300/PL-300-options-74-1.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"The error is caused by [answer choice].":{1:`error values in the source data`,2:`mismatched data types`,3:`NULL values`},"The desired outcome of the custom column is [answer choice].":{1:`1A`,2:`A&1`,3:`A1`}},answer_image:`image/PL-300/PL-300-options-74-2.png`},answer:{"The error is caused by [answer choice].":`2`,"The desired outcome of the custom column is [answer choice].":`3`},alert:``,explanation:`The message Expression.Error: We cannot apply operator & to types Text and Number (Left = A, Right = 1) means that the & concatenation operator received a Text value and a Number value. In M, & combines text with text (or lists/records), so the types don't match.

The expression is trying to join "A" and 1 in that order, so the intended result is "A1". Converting the number to text fixes it:

[ColumnA] & Text.From([Column1])`,incorrects_explanation:``,referencies:`Microsoft Learn – Operators in the Power Query M language (https://learn.microsoft.com/powerquery-m/operators)
Microsoft Learn – Text.From (https://learn.microsoft.com/powerquery-m/text-from)`},75:{question:`You have a Power BI semantic model. You discover that the semantic model contains values that display as errors. You need to use the data profiling features in Power Query to preview the data and identify the issues.

What should you select to gain insight into the number of errors in the model, and what should you select to resolve the errors? To answer, select the appropriate options in the answer area.

NOTE: Each correct answer is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"To gain insight, select":{1:`Column distribution`,2:`Column quality`,3:`Formula Bar`,4:`Monospaced`},"To resolve the errors, select":{1:`Keep Errors`,2:`Remove Duplicates`,3:`Remove Empty`,4:`Replace Errors`}}},answer:{"To gain insight, select":`2`,"To resolve the errors, select":`4`},alert:``,explanation:`Column quality (View tab > Data preview) shows, under each column header, the percentage of Valid, Error and Empty values, so it gives immediate insight into how many errors exist.

Replace Errors (Transform tab or column shortcut menu) replaces every error value in the selected columns with a value you specify, such as null or 0, resolving the errors. Keep Errors only isolates the rows with errors, and Remove Duplicates/Remove Empty don't address errors.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/power-query/data-profiling-tools)
Microsoft Learn – Dealing with errors in Power Query (https://learn.microsoft.com/power-query/dealing-with-errors)`},76:{question:`You use Power BI Desktop to open a PBIX file that contains a Microsoft Excel data source. You attempt to refresh the data and receive the following error message:

Expression.Error: The column 'Cost' of the table wasn't found.

What is a possible cause of the error?`,options:{type:`single`,answers:{A:`The Cost column was renamed in the data source.`,B:`The data in the Cost column cannot be converted into the target data type.`,C:`The privacy level of the data source does not allow combining the data with other data sources.`,D:`The source file was moved to a new location.`}},answer:`A`,alert:``,explanation:`Power Query steps such as Changed Type or Renamed Columns reference columns by name. If the Cost column is renamed (or removed) in the Excel source, the next refresh fails with "The column 'Cost' of the table wasn't found".`,incorrects_explanation:`• B: A conversion problem produces cell-level DataFormat.Error values, not a missing-column error.
• C: Privacy-level conflicts produce a Formula.Firewall error.
• D: A moved file produces a DataSource.Error (file not found), not a missing-column error.`,referencies:`Microsoft Learn – Dealing with errors in Power Query (https://learn.microsoft.com/power-query/dealing-with-errors)`},77:{question:`You attempt to connect Power BI Desktop to a Cassandra database. From the Get Data connector list, you discover that there is no specific connector for the Cassandra database.

You need to select an alternate data connector that will connect to the database. Which type of connector should you choose?`,options:{type:`single`,answers:{A:`Microsoft SQL Server database`,B:`ODBC`,C:`OLE DB`,D:`OData`}},answer:`B`,alert:``,explanation:`When there is no native connector, use a generic interface. Cassandra provides ODBC drivers; after installing the driver (and optionally configuring a DSN), the Power BI ODBC connector can import data from the database.`,incorrects_explanation:`• A: The SQL Server connector only connects to SQL Server.
• C: OLE DB is a generic interface, but Cassandra is accessed through ODBC drivers, which is the expected answer.
• D: OData requires a REST service on top of the data; it isn't a direct database connector.`,referencies:`Microsoft Learn – Connect to ODBC data sources in Power BI Desktop (https://learn.microsoft.com/power-bi/connect-data/desktop-connect-using-generic-interfaces)
Microsoft Learn – ODBC connector (https://learn.microsoft.com/power-query/connectors/odbc)`},78:{question:`You are profiling data by using Power Query Editor. You have a table that contains a column named column1. Column statistics and Value distribution for column1 are shown in the following exhibit.

image/PL-300/PL-300-options-78-1.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"There [answer choice] only once.":{1:`are 20 values that occur`,2:`are 365 values that occur`,3:`are 277,329 values that occur`,4:`is one value that occurs`},"The Pear, Flowering species is found more often in column1 than the [answer choice] species.":{1:`Ash, Green`,2:`Crabapple, Flowering`,3:`Elm, American`,4:`Spruce, Blue`}},answer_image:`image/PL-300/PL-300-options-78-2.png`},answer:{"There [answer choice] only once.":`1`,"The Pear, Flowering species is found more often in column1 than the [answer choice] species.":`3`},alert:`The exhibit only shows the first bars of the distribution; the second answer (Elm, American) is based on the image of the original solution and cannot be fully verified with the exhibit.`,explanation:`In Column statistics, Unique is the number of values that appear exactly once in the column (Distinct is the number of different values). Unique = 20, so there are 20 values that occur only once.

Value distribution sorts the values from most to least frequent. Ash, Green is the most frequent value, so Pear, Flowering cannot be more frequent than it. In the full distribution, Pear, Flowering appears above Elm, American, so it is found more often than Elm, American.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/power-query/data-profiling-tools)`},79:{question:`You have a Power BI report that contains the visual shown in the following exhibit.

image/PL-300/PL-300-options-79.png

You need to make the visual more accessible to users who have color vision deficiency. What should you do?`,options:{type:`single`,answers:{A:`Change the font color of values in the Sales column to white.`,B:`Change the red background color to orange.`,C:`Add additional measures to the table values.`,D:`Add icons to represent the sales status of each product.`}},answer:`D`,alert:``,explanation:`The table uses only red and green background colors to show sales status, which users with color vision deficiency (especially red-green) cannot distinguish. Accessibility guidance says not to use color as the only way to convey information. Conditional-formatting icons add a shape-based cue for each status.`,incorrects_explanation:`• A: White text doesn't add a non-color cue and can reduce contrast.
• B: Orange vs. green still relies only on color.
• C: More measures add clutter without indicating the status in a non-color way.`,referencies:`Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/power-bi/create-reports/desktop-accessibility-creating-reports)
Microsoft Learn – Apply conditional formatting in tables and matrixes (https://learn.microsoft.com/power-bi/create-reports/desktop-conditional-table-formatting)`},80:{question:`You are designing the data model for a Power BI semantic model. You have the following tables in the star schema: Date, Patient, Test, and Test Result. (The exhibit with the table definitions could not be rendered from the source PDF. The Test Result table records each administered test with its result value and keys to Date, Patient and Test; the Patient table contains columns such as Patient key, Patient source ID, Date of birth, and Last name.)

Which table is the fact table of the star schema, and which column in the Patient table is the surrogate key of the star schema? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"Fact table":{1:`Test Result`},"Surrogate key (Patient table)":{1:`Patient key`}}},answer:{"Fact table":`1`,"Surrogate key (Patient table)":`1`},alert:`The images of the exhibit and the answer area could not be extracted from the PDF; the question text has been reconstructed from the original explanation.`,explanation:`In a star schema, the fact table stores events or observations with numeric measures and foreign keys to the dimensions. Test Result records each administered test with its result value and references Date, Patient and Test, so it is the fact table.

A surrogate key is a unique, system-generated identifier for each dimension row, with no business meaning, used to relate the dimension to the fact table. Patient key is the surrogate key; Patient source ID is the natural (business) key from the source system, and Date of birth and Last name are descriptive attributes.`,incorrects_explanation:``,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/power-bi/guidance/star-schema)`},81:{question:`You have a Power BI semantic model that contains two queries. You discover that a report based on the model has performance issues. You plan to use Power Query to reduce the data loaded to the model.

Which two actions should you perform? Each correct answer presents part of the solution.

NOTE: Each correct answer is worth one point.`,options:{type:`multiple`,answers:{A:`Apply group by and summarize techniques.`,B:`Combine the queries by using Append.`,C:`Remove unnecessary columns and rows.`,D:`Combine the queries by using Merge.`,E:`Create a new query group.`}},answer:[`A`,`C`],alert:``,explanation:`Microsoft's data reduction techniques for Import models include removing unnecessary columns, removing unnecessary rows (filtering), and grouping by and summarizing to a higher grain. These reduce the volume of data loaded, resulting in a smaller model, faster refreshes and better query performance.`,incorrects_explanation:`• B: Append stacks the rows of both queries; it doesn't reduce the total data loaded.
• D: Merge joins tables and usually adds columns, it doesn't reduce data.
• E: Query groups only organize queries in the editor; they have no effect on the data loaded.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Group by or summarize rows (https://learn.microsoft.com/power-query/group-by)`},82:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.

You have an on-premises data gateway. You need to reduce the amount of data sent through the gateway by semantic models that run in Import storage mode.

Solution: You create aggregations to summarize results.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:`Disputed answer: if "aggregations" were interpreted as grouping the data in Power Query with query folding, it would indeed reduce the data. "No" is kept because the Power BI aggregations feature does not reduce the volume that goes through the gateway in Import mode.`,explanation:`Power BI aggregations (user-defined or automatic) are designed to speed up queries over large DirectQuery tables by answering high-level queries from a cached, summarized table. In a model that is entirely in Import mode, all data defined by the queries is still imported through the gateway at each refresh, so adding aggregations doesn't reduce the data sent through the gateway.

To reduce gateway traffic for Import models, reduce the data at the source: filter rows, remove columns, or configure incremental refresh so that only recent partitions are refreshed.`,incorrects_explanation:`• A: Model aggregations don't change how much data an Import refresh pulls through the gateway.`,referencies:`Microsoft Learn – User-defined aggregations (https://learn.microsoft.com/power-bi/transform-model/aggregations-advanced)
Microsoft Learn – Incremental refresh and real-time data for semantic models (https://learn.microsoft.com/power-bi/connect-data/incremental-refresh-overview)`},83:{question:`You use Power Query Editor to review a query that contains a column named Country. You need to view the following information in the Data preview view for the Country column:

• The percentage of values that contain errors
• The count of empty values

What should you enable? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"The percentage of values that contain errors":{1:`Column distribution`,2:`Column profile`,3:`Column quality`},"The count of empty values":{1:`Column distribution`,2:`Column profile`,3:`Column quality`}}},answer:{"The percentage of values that contain errors":`3`,"The count of empty values":`2`},alert:`The images of the answer area could not be extracted; the options have been reconstructed from the original explanation.`,explanation:`Column quality shows, under each column header, the percentage of Valid, Error and Empty values.

Column profile opens a pane below the data preview with Column statistics, which include exact counts such as Count, Error, Empty, Distinct and Unique, plus the value distribution chart. Column distribution only shows the distinct and unique counts and the frequency chart; it doesn't show errors or empties.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/power-query/data-profiling-tools)`},84:{question:`You have a Power BI semantic model named Model1 that contains two fields named Sales and Quarter. Model1 contains a DAX measure that sums the Sales column.

You need to create a report that will contain the visual shown in the following exhibit.

image/PL-300/PL-300-options-84.png

The solution must NOT require additional DAX measures. Which type of visual should you use?`,options:{type:`single`,answers:{A:`ribbon chart`,B:`line chart`,C:`100% stacked area chart`,D:`area chart`}},answer:`C`,alert:`The original gave D (area chart) and said that the exhibit showed a single series with absolute values. The image shows four stacked products with the Y axis from 0% to 100%, which is a 100% stacked area chart (C), which calculates the percentages without additional DAX measures.`,explanation:`The exhibit shows the share of sales of Product A–D per quarter, with the Y-axis running from 0% to 100% and the stacked areas always totaling 100%. That is a 100% stacked area chart: you put Quarter on the X-axis, Category in Legend and the existing sales measure in Values, and the visual calculates the percentages itself, so no additional DAX measure is needed.`,incorrects_explanation:`• A: A ribbon chart shows rank changes with ribbons between columns, not percentage areas.
• B: A line chart shows lines without stacked filled areas or a 100% scale.
• D: A standard area chart (or stacked area chart) plots absolute values; showing each product as a percentage of the total would require an extra percentage measure.`,referencies:`Microsoft Learn – Visualization types in Power BI (https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a)
Microsoft Learn – Basic area chart (https://learn.microsoft.com/power-bi/visuals/power-bi-line-chart)`},85:{question:`You have a Power BI report that contains a bar chart. The bar chart displays sales by country.

You need to ensure that a summary of the data shown on the bar chart is accessible by using a screen reader. What should you configure on the bar chart?`,options:{type:`single`,answers:{A:`the tab order`,B:`alt text`,C:`conditional formatting`,D:`the layer order`}},answer:`B`,alert:``,explanation:`Alt text describes a visual for screen reader users: when a user lands on a visual, the screen reader reads its type, title and alt text. Alt text can be static or driven by a measure (conditional formatting of alt text) so that it summarizes the current data shown by the bar chart.`,incorrects_explanation:`• A: Tab order controls keyboard navigation order, not what is read about the visual's content.
• C: Conditional formatting changes visual appearance, it doesn't provide a text summary.
• D: Layer order controls stacking of overlapping visuals and has nothing to do with screen readers.`,referencies:`Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/power-bi/create-reports/desktop-accessibility-creating-reports)
Microsoft Learn – Consume Power BI reports by using accessibility features (https://learn.microsoft.com/power-bi/create-reports/desktop-accessibility-consuming-tools)`},86:{question:`You have a Microsoft Power BI Desktop report named Report1 that uses an Azure SQL database as a data source. A user named User1 plans to create a report by using the same data source as Report1.

You need to simplify the connection to the data source for User1. Which type of file should you create?`,options:{type:`single`,answers:{A:`PBIDS`,B:`PBIT`,C:`XLSX`,D:`PBIX`}},answer:`A`,alert:``,explanation:`A Power BI data source file (.pbids) contains only the connection details for a data source (for example, server and database). When User1 opens it, Power BI Desktop starts and goes straight to the connection for that source, prompting only for credentials, so User1 can build a new report without configuring the connection.`,incorrects_explanation:`• B: A .pbit template contains the whole report definition (queries, model, visuals), not just a simplified connection.
• C: An Excel workbook is itself a data source and can't hold a reusable Azure SQL connection for Power BI Desktop.
• D: A .pbix is a complete report with model and data, not a connection file for starting a new report.`,referencies:`Microsoft Learn – Use PBIDS files to get data (https://learn.microsoft.com/power-bi/connect-data/desktop-data-sources#use-pbids-files-to-get-data)`},87:{question:`You use Power Query Editor to import three tables named Customers, Address, and Country. In the source system, not every customer has a related address, but every address has a related country.

You need to merge all the tables into a single query. The solution must optimize query refresh performance.

Which type of join should you use for each merge operation? To answer, drag the appropriate join types to the correct operations. Each join type may be used once, more than once, or not at all.

NOTE: Each correct selection is worth one point.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-87.png`,answers:{1:`Inner`,2:`Left anti`,3:`Left outer`,4:`Right anti`,5:`Right outer`}},answer:{"Join Customers with Address":`3`,"Join Address with Country":`1`},alert:``,explanation:`Customers with Address: not every customer has an address, so a left outer join (Customers as the first table) is needed to keep all customers; an inner join would drop customers without an address.

Address with Country: every address has a matching country, so an inner join returns the same rows as a left outer join. The inner join is the most restrictive join that meets the requirement and is generally the most efficient, which optimizes refresh performance.`,incorrects_explanation:``,referencies:`Microsoft Learn – Merge queries overview (https://learn.microsoft.com/power-query/merge-queries-overview)
Microsoft Learn – Inner join (https://learn.microsoft.com/power-query/merge-queries-inner)`},88:{question:`You have a Power BI semantic model that contains four queries named Query1, Query2, Query3, and Query4. Query1 loads customer data into the model and is referenced by the other three queries.

You discover that data refresh for the model is slow.

You need to improve the data refresh time. The solution must minimize costs.

What should you do?`,options:{type:`single`,answers:{A:`Run the Table.Buffer function in Query1.`,B:`From the Power BI Admin portal, increase the Capacity settings.`,C:`Reconfigure Query1 as a dataflow entity.`,D:`Duplicate Query1 to all the other queries.`}},answer:`C`,alert:``,explanation:`When other queries reference Query1, each referencing query re-evaluates Query1 during refresh, so the data source is queried several times for the same customer data.

Moving the Query1 logic into a dataflow entity (table) means the source is queried and transformed once when the dataflow refreshes. The semantic model then reads the already-prepared data from the dataflow, which removes the redundant evaluations against the source. Dataflows are available with Power BI Pro, so no extra capacity cost is required.`,incorrects_explanation:`• A: Table.Buffer buffers a table in memory within a single query evaluation; it does not stop each referencing query from evaluating Query1 again during refresh.
• B: Increasing capacity requires Premium/Fabric capacity resources, which adds cost and violates the requirement.
• D: Duplicating Query1 still runs the same source query several times and adds maintenance overhead.`,referencies:`Microsoft Learn – Dataflows best practices (https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-best-practices)
Microsoft Learn – Introduction to dataflows and self-service data prep (https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-introduction-self-service)
Microsoft Learn – Table.Buffer (https://learn.microsoft.com/en-us/powerquery-m/table-buffer)`},89:{question:`You use Power Query Editor to load two queries named Query1 and Query2.

Query1 results in the following error: Expression.Error: The column 'Sales' of the table wasn't found.

Query2 results in the following error: DataFormat.Error: We couldn't convert to Number. (Details: "NA").

Which type of error occurred for each query? To answer, drag the appropriate error types to the correct queries. Each error type may be used once, more than once, or not at all.

NOTE: Each correct selection is worth one point.

(The exhibit images with the error messages and the list of error types could not be extracted from the source PDF.)`,options:{type:`draggable`,answers:{1:`Cell-level`,2:`Step-level`}},answer:{Query1:`2`,Query2:`1`},alert:``,explanation:`Query1: a step references a column ('Sales') that does not exist at that point of the query. This is a step-level error: it prevents the query from loading and Power Query shows the error in a yellow pane for that step.

Query2: the data type conversion to Number fails only for specific values (such as "NA"). This is a cell-level error: the query still loads, and the affected cells show Error values that you can inspect, remove, or replace.`,incorrects_explanation:``,referencies:`Microsoft Learn – Dealing with errors in Power Query (https://learn.microsoft.com/en-us/power-query/dealing-with-errors)
Microsoft Learn – Error handling (https://learn.microsoft.com/en-us/power-query/error-handling)`},90:{question:`You plan to create a Power BI report that will be connected to multiple data sources. One of the data sources contains tax records.

You need to ensure that other queries cannot access the tax record information.

To what should you set Privacy Level for the data source?`,options:{type:`single`,answers:{A:`None`,B:`Private`,C:`Organizational`,D:`Public`}},answer:`B`,alert:``,explanation:`The Private privacy level is intended for sources that contain sensitive or confidential information. A Private data source is completely isolated from other data sources, so Power Query will not send its data to other sources (for example, when folding a combined query), which protects the tax records.`,incorrects_explanation:`• A: None ignores privacy levels, so data could be combined and sent to other sources.
• C: Organizational sources can be combined with other Organizational and Public sources; it does not provide full isolation.
• D: Public imposes no isolation at all and is meant for freely available data.`,referencies:`Microsoft Learn – Power BI Desktop privacy levels (https://learn.microsoft.com/en-us/power-bi/enterprise/desktop-privacy-levels)
Microsoft Learn – Privacy levels in Power Query (https://learn.microsoft.com/en-us/power-query/privacy-levels)`},91:{question:`You have a semantic model that contains a table named Sales. The table contains the following columns:

• Order ID
• Product ID
• Sales Date
• Sales Amount

You need to create a DAX measure that will return the total sales amount for the same dates from the previous year.

How should you complete the measure? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.

PrevYearTotalSalesAmount =
    [Box 1] (
        SUM ( Sales[Sales Amount] ),
        [Box 2] ( Sales[Sales Date] )
    )`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`CALCULATE`,2:`CALCULATETABLE`,3:`SUMX`},"Box 2":{1:`SAMEPERIODLASTYEAR`,2:`PARALLELPERIOD`,3:`PREVIOUSYEAR`}}},answer:{"Box 1":`1`,"Box 2":`1`},alert:``,explanation:`CALCULATE evaluates the expression SUM(Sales[Sales Amount]) in a modified filter context defined by its filter arguments.

SAMEPERIODLASTYEAR returns the set of dates shifted one year back from the dates in the current context, which is exactly "the same dates from the previous year".

PrevYearTotalSalesAmount =
CALCULATE (
    SUM ( Sales[Sales Amount] ),
    SAMEPERIODLASTYEAR ( Sales[Sales Date] )
)

CALCULATETABLE returns a table, not a scalar, and SUMX needs a table as its first argument. PARALLELPERIOD and PREVIOUSYEAR return the full previous year (or full shifted periods), not the same dates.`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – SAMEPERIODLASTYEAR function (DAX) (https://learn.microsoft.com/en-us/dax/sameperiodlastyear-function-dax)`},92:{question:`You plan to generate a line chart to visualize and compare the last six months of sales data for several series.

You need to increase the accessibility of the visual.

What should you do?`,options:{type:`single`,answers:{A:`Configure a unique marker for each series.`,B:`Configure a distinct color for each series.`,C:`Replace long text with abbreviations and acronyms.`,D:`Move important information to a tooltip.`}},answer:`A`,alert:``,explanation:`Accessible design should not rely on color alone to convey information. For line charts, Microsoft recommends using a different marker shape for each series so that users with color vision deficiencies (or viewing a black-and-white printout) can still tell the lines apart.`,incorrects_explanation:`• B: Distinct colors alone are not sufficient for users with color vision deficiencies.
• C: Abbreviations and acronyms make content harder to understand and to read with a screen reader.
• D: Tooltips require hover interaction and are hard to reach with keyboard or screen readers; important information should be visible.`,referencies:`Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports)`},93:{question:`You plan to use Power Query Editor to get data from an API. The API returns a JSON response. You have a username and password for the API.

Which data source and authentication method should you use to connect to the API? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"Data source":{1:`Dataflows`,2:`JSON`,3:`OData`,4:`Web`},Authentication:{1:`Anonymous`,2:`Basic`,3:`Organizational account`,4:`Web API`}},answer_image:`image/PL-300/PL-300-options-93.png`},answer:{"Data source":`4`,Authentication:`2`},alert:``,explanation:`The Web connector (Web.Contents) calls any HTTP endpoint by URL and can parse the JSON response. The JSON connector is meant for JSON files, and OData only applies to OData feeds.

Basic authentication sends a username and password with the request, which matches the credentials you have. Web API authentication is for an API key, and Organizational account is for Microsoft Entra ID sign-in.`,incorrects_explanation:``,referencies:`Microsoft Learn – Web connector (https://learn.microsoft.com/en-us/power-query/connectors/web/web)
Microsoft Learn – Authentication with a data source (https://learn.microsoft.com/en-us/power-query/connector-authentication)`},94:{question:`You use Power Query Editor to review a query (exhibit not available in the source).

Each Region value appears only on the row where it first occurred. Each subsequent occurrence of the Region value is blank.

You need to ensure that every row contains the correct non-blank value. The solution must minimize development effort.

Which column should you select, and which action should you perform on the column? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{Column:{1:`Region`},Action:{1:`Fill down.`}}},answer:{Column:`1`,Action:`1`},alert:``,explanation:`The Region column contains null values below each first occurrence of a region. Fill down copies the last non-null value into the null cells below it until the next non-null value is found, which is exactly what is required with a single step.

Fill up works in the opposite direction, Replace values would require manual, value-by-value work, and Unpivot changes the table structure instead of filling missing values.`,incorrects_explanation:``,referencies:`Microsoft Learn – Fill values in a column (https://learn.microsoft.com/en-us/power-query/fill-values-column)`},95:{question:`You have a table named DimCountries that contains a column named Country as shown in the following table.

image/PL-300/PL-300-options-95.png

You plan to use DimCountries as a dimension in a report.

You need to ensure that the Country column in DimCountries lists each country only once.

Which two actions should you perform on the Country column? Each correct answer presents part of the solution.

NOTE: Each correct answer is worth one point.`,options:{type:`multiple`,answers:{A:`Replace the empty fields.`,B:`Apply a Clean transform.`,C:`Remove duplicate values.`,D:`Change Data category to Country.`,E:`Apply a Capitalize Each Word transform.`}},answer:[`C`,`E`],alert:`The original gave B and C, with an explanation about 'United Kingdom' with spaces, which does not appear in the table. The table shows duplicates that differ only in casing (Afghanistan/afghanistan, Andorra/andorra), so 'Capitalize Each Word' (E) is needed and then 'Remove duplicates' (C).`,explanation:`The column contains values that differ only by letter case, such as "Afghanistan"/"afghanistan" and "Andorra"/"andorra". Power Query comparisons are case-sensitive, so Remove duplicates alone would keep both versions.

First apply Capitalize Each Word to standardize the case ("afghanistan" becomes "Afghanistan"), and then Remove duplicates so that each country appears only once.`,incorrects_explanation:`• A: Replacing empty fields does not merge the case-different duplicates.
• B: Clean removes non-printable characters; it does not change letter case, so "afghanistan" would still differ from "Afghanistan".
• D: Data category is metadata used for maps; it does not change values or remove duplicates.`,referencies:`Microsoft Learn – Remove duplicates (https://learn.microsoft.com/en-us/power-query/working-with-duplicates)
Microsoft Learn – Text.Proper (https://learn.microsoft.com/en-us/powerquery-m/text-proper)`},96:{question:`You are using Performance analyzer to analyze the performance of a visual in a Power BI report.

You need to identify the following log information:

• The time spent to retrieve data from a source
• The time required to wait for other visuals to complete

Which task categories should you review? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-96.png`,answers:{"The time spent to retrieve data from the source":{1:`DAX query`,2:`Evaluated parameters`,3:`Other`,4:`Visual display`},"The time required to wait for other visuals to complete":{1:`DAX query`,2:`Evaluated parameters`,3:`Other`,4:`Visual display`}}},answer:{"The time spent to retrieve data from the source":`1`,"The time required to wait for other visuals to complete":`3`},alert:``,explanation:`DAX query: the time between the visual sending the query and Analysis Services returning the results. For DirectQuery sources it includes the time waiting for the source to return the data.

Other: the time the visual needs to prepare queries, wait for other visuals to complete, or perform other background processing.

Visual display is the time to render the visual on screen; Evaluated parameters relates to field parameters and is not used for either measurement.`,incorrects_explanation:``,referencies:`Microsoft Learn – Use Performance Analyzer to examine report element performance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-performance-analyzer)`},97:{question:`You have a semantic model that uses a live connection to a semantic model in the Power BI service.

You need to create a Power BI report named RPT1 that only uses the live connection.

Which three components can you add to RPT1? Each correct answer presents a complete solution.`,options:{type:`multiple`,answers:{A:`a report measure`,B:`a new column`,C:`a calculated table`,D:`a calculated column`,E:`a new table`}},answer:[`A`,`C`,`D`],alert:`Ambiguous question: with a pure live connection only report measures (and visual calculations) can be added; calculated tables and columns require switching to DirectQuery (composite model). In addition, 'new column' and 'calculated column' are synonyms in Power BI Desktop. The original answer A, C, D is kept.`,explanation:`With a pure live connection to a Power BI semantic model, the report author can add report-level measures (and visual calculations) without changing the remote model.

To add other DAX objects, the connection is changed to DirectQuery for Power BI semantic models, creating a local composite model on top of the remote model. In that local model you can add calculated tables and calculated columns (calculated columns on remote tables are limited; they are fully supported on local tables).

The expected answer is therefore the three DAX artifacts: report measure, calculated table, and calculated column.`,incorrects_explanation:`• B: "New column" in the Power Query sense (adding a column in the source schema) is not possible because the remote model's schema cannot be edited from the report.
• E: Adding a new table from another source (e.g., Enter data) turns the report into a composite model rather than one that only uses the live connection.`,referencies:`Microsoft Learn – Report-level measures for live connections (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-report-lifecycle-datasets)
Microsoft Learn – Use DirectQuery for Power BI semantic models and Analysis Services (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-datasets-azure-analysis-services)`},98:{question:`You have a Fabric tenant that hosts the semantic models shown in the following table.

image/PL-300/PL-300-options-98-1.png

You have the following requirements:

• The export of reports that contain Personally Identifiable Information (PII) must be prevented.
• Data used for financial decisions must be reviewed and approved before use.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.

NOTE: Each correct selection is worth one point.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-98-2.png`,answers:{1:`The Sales semantic model requires a sensitivity label.`,2:`The Operations semantic model requires a sensitivity label and must be certified.`,3:`The Finance semantic model requires a sensitivity label and must be certified.`}},answer:{1:!0,2:!1,3:!0},alert:`The need for a sensitivity label for the Finance model is not directly deduced from the requirements (only the certification is); Yes is kept because it is the most defensible answer for confidential financial data.`,explanation:`Sales: contains employee salary data (PII). Preventing export is achieved with a Microsoft Purview sensitivity label (with protection settings that block export), so it requires a label. It is also used for bonus calculations, but the statement only asks about the label: Yes.

Operations: environmental sensor data is neither PII nor used for financial decisions, so neither requirement applies: No.

Finance: financial transaction data is used for budget planning and board reports (financial decisions), so it must be certified, which represents review and approval by authorized reviewers. As confidential financial data it should also carry a sensitivity label: Yes.`,incorrects_explanation:``,referencies:`Microsoft Learn – Sensitivity labels in Power BI (https://learn.microsoft.com/en-us/power-bi/enterprise/service-security-sensitivity-label-overview)
Microsoft Learn – Endorse your content (https://learn.microsoft.com/en-us/fabric/fundamentals/endorsement-promote-certify)`},99:{question:`You have a semantic model named Model1. You have a Power BI report named RPT1 that is connected to Model1. RPT1 contains a table visual named Table1 that shows the results of multiple measures.

You discover that the DAX query for Table1 runs slowly.

You need to identify which measure is slowing query performance.

What should you use?`,options:{type:`single`,answers:{A:`DAX query view`,B:`Power Query Editor`,C:`Model view`,D:`Performance analyzer`}},answer:`D`,alert:``,explanation:`Performance analyzer records, for each visual, the duration of the DAX query, visual display, and other tasks. You can capture the query of Table1, copy it, and test the measures (for example by removing them one at a time from the visual or analyzing the copied query) to isolate the slow measure.

It is the Power BI Desktop tool designed for diagnosing report visual performance.`,incorrects_explanation:`• A: DAX query view is for writing and running DAX queries; it does not record the performance of the report's visuals.
• B: Power Query Editor handles data ingestion and transformation, not DAX query performance.
• C: Model view manages tables, relationships, and properties; it has no performance diagnostics.`,referencies:`Microsoft Learn – Use Performance Analyzer to examine report element performance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-performance-analyzer)`},100:{question:`You use Power Query Editor to ingest data into Power BI Desktop. The total dataset contains 250,000 rows. All the rows match the format of the data as shown in the following exhibit.

image/PL-300/PL-300-options-100.png

You need to optimize the data model size of the table.

Which type of data should you use for the Value column and the Datetime column? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{Value:{1:`Decimal number`,2:`Fixed decimal number`,3:`Percentage`,4:`Whole number`},Datetime:{1:`Date`,2:`Date/time/timezone`,3:`Datetime`,4:`Time`}}},answer:{Value:`4`,Datetime:`1`},alert:``,explanation:`Value: all values have a zero fractional part (78000.00, 85000.00, 17000.00), so Whole number stores them without unnecessary precision and compresses best.

Datetime: every time component is 00:00:00, so the time part adds no information. Converting to Date keeps the useful part and reduces storage. Time would discard the date and lose information.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Data types in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-types)`},101:{question:`You have a semantic model that contains two tables named Sales and Date. The Sales table relates to the Date table by using a many-to-one relationship. The Sales table contains the following columns:

• Date
• Product
• SalesAmount

You need to create a DAX measure for a rolling 31-day sales total that will return the total sales amount for a selected date and the previous 30 days.

Which DAX expression should you use?`,options:{type:`single`,answers:{A:`CALCULATE(SUM(Sales[SalesAmount]), DATESBETWEEN('Date'[Date], MAX('Date'[Date]) - 30, MAX('Date'[Date])))`,B:`CALCULATE(SUM(Sales[SalesAmount]), DATEADD('Date'[Date], -30, DAY))`,C:`CALCULATE(SUM(Sales[SalesAmount]), DISTINCTCOUNT('Date'[Date]) = 31)`,D:`CALCULATE(SUM(Sales[SalesAmount]), DATESMTD('Date'[Date]))`}},answer:`A`,alert:`The text of the options was damaged in the PDF: option A said '-36' (restored to '-30', consistent with the 31-day window), option B was truncated (reconstructed with DATEADD according to the original explanation) and 'DATESHTD' has been interpreted as DATESMTD.`,explanation:`DATESBETWEEN returns a contiguous set of dates between a start date and an end date (inclusive). With the end date MAX('Date'[Date]) (the selected date) and the start date 30 days earlier, the window contains 31 days, and CALCULATE sums the sales over that window.

Rolling 31 Days =
CALCULATE (
    SUM ( Sales[SalesAmount] ),
    DATESBETWEEN (
        'Date'[Date],
        MAX ( 'Date'[Date] ) - 30,
        MAX ( 'Date'[Date] )
    )
)`,incorrects_explanation:`• B: DATEADD shifts the current dates by an interval; it does not return a 31-day range ending on the selected date.
• C: DISTINCTCOUNT(...) = 31 is not a valid filter that defines a date window.
• D: DATESMTD returns month-to-date dates, not a rolling 31-day period.`,referencies:`Microsoft Learn – DATESBETWEEN function (DAX) (https://learn.microsoft.com/en-us/dax/datesbetween-function-dax)
Microsoft Learn – DATEADD function (DAX) (https://learn.microsoft.com/en-us/dax/dateadd-function-dax)`},102:{question:`You have a semantic model that contains a table named Employees. The table contains the following columns:

• Employee ID
• First Name
• Last Name
• Department
• Salary

Each employee is uniquely identified by using Employee ID.

You need to create a DAX measure that will calculate the average salary of all the employees in the sales department.

Which DAX expression should you use?`,options:{type:`single`,answers:{A:`AVERAGE('Employees'[Salary])`,B:`CALCULATE(AVERAGE('Employees'[Salary]), 'Employees'[Department] = "Sales")`,C:`DISTINCTCOUNT('Employees'[Salary])`,D:`CALCULATE(DISTINCTCOUNT('Employees'[Salary]), 'Employees'[Department] = "Sales")`}},answer:`B`,alert:``,explanation:`AVERAGE('Employees'[Salary]) computes the average salary, and the Boolean filter argument 'Employees'[Department] = "Sales" makes CALCULATE evaluate it only for rows of the Sales department (replacing any existing filter on Department).`,incorrects_explanation:`• A: Averages the salary of all employees in the current filter context, not only Sales.
• C: Counts distinct salary values; it does not compute an average.
• D: Counts distinct salary values in Sales; still not an average.`,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – AVERAGE function (DAX) (https://learn.microsoft.com/en-us/dax/average-function-dax)`},103:{question:`You are connecting a Power BI semantic model to a large enterprise data warehouse containing 500 million rows of transactional data. The business requires near real-time analytics with sub-second query response times, but the IT department wants to minimize the load on the database server during peak hours.

After evaluating the data volume and refresh requirements, you need to recommend a storage mode.

Which storage mode should you implement?`,options:{type:`single`,answers:{A:`Import mode, configured with incremental refresh to load only the most recent 30 days of data`,B:`DirectQuery mode to ensure every query hits the live database`,C:`Direct Lake mode to achieve the lowest latency without materializing data in Power BI`,D:`Dual mode, combining DirectQuery with a local cache for frequently accessed columns`}},answer:`A`,alert:`The wording of option A is imprecise (incremental refresh keeps the history and only refreshes the recent period), but it is the most defensible option.`,explanation:`Import mode caches the data in the VertiPaq engine, which delivers the fastest (sub-second) query responses and does not send report queries to the warehouse. Incremental refresh keeps the historical partitions and refreshes only the most recent period, which keeps refreshes short and the load on the source low, and refreshes can be scheduled outside peak hours.

If true real-time data were required, incremental refresh can be extended with a DirectQuery partition (hybrid table), but among the options Import with incremental refresh best balances performance and source load.`,incorrects_explanation:`• B: DirectQuery sends every visual query to the warehouse, increasing load during peak hours and usually not achieving sub-second performance on 500 million rows.
• C: Direct Lake requires the data to be stored as Delta tables in OneLake (Fabric); the source here is an existing enterprise data warehouse.
• D: Dual is a per-table setting (typically for dimensions) that lets a table act as Import or DirectQuery; it is not a column-level cache and does not by itself meet the requirements for a large fact table.`,referencies:`Microsoft Learn – Incremental refresh and real-time data for semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview)
Microsoft Learn – Semantic model modes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand)`},104:{question:`During data profiling in Power Query, you notice that a customer ID column contains approximately 8% null values scattered throughout the dataset. Additionally, some rows have customer IDs stored as text strings like "CUST-001" while others are stored as pure numeric values like "123".

Before you can use this column as a foreign key to join with a customer dimension table, you must resolve these inconsistencies.

Which steps should you take? (Select all that apply.)`,options:{type:`multiple`,answers:{A:`Remove all rows with null customer IDs to ensure data integrity.`,B:`Create a custom column that standardizes all customer IDs to a consistent format before establishing relationships.`,C:`Change the data type to text and use padding or concatenation to normalize the format across all values.`,D:`Keep the null values and create a separate 'Unknown Customer' category in the dimension table to handle them.`,E:`Split the customer ID column into two separate columns: one for numeric IDs and one for text-prefixed IDs.`}},answer:[`B`,`C`,`D`],alert:`The original gave A, B, C. Removing the 8% of rows with a null key loses real transactions and distorts the totals; the best practice (and the one that respects data integrity) is to keep them and assign them to an 'Unknown Customer' member (D). Therefore the answer is B, C, D.`,explanation:`The key values must use a single, consistent format and data type to match the customer dimension: convert the column to text and normalize the values (for example, "123" to "CUST-123" or padded "CUST-0123"), typically in a custom column that becomes the foreign key.

The null keys represent real transactions (about 8% of the data). Deleting them would lose sales amounts and produce wrong totals. The recommended practice is to keep the rows and map missing keys to an 'Unknown Customer' member in the dimension (replacing null with the unknown member's key), so the relationship stays valid and totals stay correct.`,incorrects_explanation:`• A: Removing 8% of the fact rows discards valid transactions and makes totals incorrect; Power BI relationships tolerate blank keys, and an Unknown member is the better practice.
• E: Splitting the IDs into two columns does not create a single consistent key and complicates the relationship.`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
Microsoft Learn – Data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},105:{question:`Your organization has a Power BI semantic model used by multiple departments. The Finance team needs to see only North America region data, while the Marketing team needs to see only EMEA region data. Both teams use the same underlying fact table.

You have already created the necessary dimensions and established the relationship cardinality correctly.

What should you implement to enforce this security requirement?`,options:{type:`single`,answers:{A:`Apply row-level security (RLS) roles using a DAX filter on the Geography table, then assign Finance users to one role and Marketing users to another role.`,B:`Create separate semantic models for each department to physically segregate the data and prevent unauthorized access.`,C:`Use Power Query to filter the Geography table before loading data into the model, removing rows that do not belong to each department.`,D:`Apply column-level security to hide the Region column from unauthorized users and rely on role-based access to the workspace.`}},answer:`A`,alert:``,explanation:`Row-level security restricts which rows each user can see within a single semantic model. Create one role per department with a DAX filter on the Geography table (for example [Region] = "North America" for Finance and [Region] = "EMEA" for Marketing), and assign users or groups to the roles in the Power BI service. The filter propagates from the dimension to the fact table through the relationships.`,incorrects_explanation:`• B: Separate models duplicate data and maintenance and defeat the purpose of a shared model.
• C: Filtering in Power Query removes the data for everyone; it cannot provide different views to different users.
• D: Object/column-level security hides columns, not rows, so users would still see all regions' data.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)`},106:{question:`You have built a Power BI report with multiple visuals: a line chart showing monthly revenue trends, a table showing transaction details by customer, and a clustered column chart comparing regional performance.

Users report that when they click on a region in the column chart, the line chart updates (correctly filtering to that region), but the transaction details table also filters unexpectedly and becomes nearly empty. The table should remain unfiltered by region to show all customer transactions regardless of region.

What configuration change should you make to resolve this issue?`,options:{type:`single`,answers:{A:`Edit the interaction between the clustered column chart and the transaction details table to set it as 'None' so the table is not affected by the column chart selection.`,B:`Recreate the transaction details table as a separate visual that uses a different data source to prevent cross-filtering.`,C:`Move the transaction details table to a different report page so it is isolated from the column chart's filtering behavior.`,D:`Add a slicer that allows users to manually override filters applied by the column chart selection.`}},answer:`A`,alert:``,explanation:`With Format > Edit interactions, select the column chart and set the interaction on the table visual to None. The column chart then still filters the line chart but no longer affects the table.`,incorrects_explanation:`• B: Using a different data source adds complexity and duplicates data for a simple interaction setting.
• C: Moving the table to another page degrades the report layout and user experience.
• D: A slicer does not stop the column chart from cross-filtering the table.`,referencies:`Microsoft Learn – Change how visuals interact in a Power BI report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-visual-interactions)`},107:{question:`You are designing a data model for an international retail organization. The fact table contains daily sales transactions, and you need to create a time-based analysis that shows year-to-date (YTD) sales, month-to-date (MTD) sales, and comparisons to the same period last year (PY).

The organization operates across multiple time zones and fiscal calendars, so a standard calendar year approach is insufficient.

What is the best approach to support these time intelligence requirements?`,options:{type:`single`,answers:{A:`Create a custom date table with columns for fiscal year, fiscal month, and corresponding prior year dates, then use CALCULATE with DATESBETWEEN to build time intelligence measures.`,B:`Use the DATEADD function directly in measures to calculate prior year values without creating a dedicated date table.`,C:`Add calculated columns to the fact table that compute YTD and MTD values during load time.`,D:`Rely on Power BI's automatic time intelligence features and set the date column as the 'Date' data type.`}},answer:`A`,alert:``,explanation:`A dedicated (custom) date table, marked as a date table, gives full control over fiscal years, fiscal months, and the mapping of prior-year periods. Measures built with CALCULATE and date-range filters (such as DATESBETWEEN, or functions like DATESYTD with a fiscal year-end) can then compute fiscal YTD, MTD, and prior-year comparisons correctly.`,incorrects_explanation:`• B: Time intelligence functions such as DATEADD require a proper contiguous date column (ideally a marked date table) and do not handle custom fiscal periods on their own.
• C: YTD/MTD values depend on the user's filter context; precomputed fact-table columns cannot respond to slicers and bloat the model.
• D: Auto date/time creates hidden calendar-year tables only; it does not support fiscal calendars and is not recommended for enterprise models.`,referencies:`Microsoft Learn – Create date tables in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables)
Microsoft Learn – Set and use date tables in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-date-tables)`},108:{question:`You have published a Power BI report to a workspace and certified it as an authoritative company standard. Shortly after publication, a data quality issue is discovered in the underlying semantic model. The issue affects a critical revenue measure, and you must update and republish the model immediately.

After you republish the corrected semantic model, you discover that the report's visual displays are refreshed, but several reports created by other team members that reference this semantic model appear to show stale data.

Which actions should you take to ensure all downstream reports reflect the corrected data? (Select all that apply.)`,options:{type:`multiple`,answers:{A:`Advise the team members to manually refresh their reports and clear their browser cache to force a data reload.`,B:`Check the refresh schedule of the semantic model and trigger a manual refresh if the scheduled refresh has not yet run.`,C:`Verify that you published the model with the same name and to the same workspace so that the relationships between the report and model are preserved.`,D:`Create a new version of the semantic model with a different name and update all downstream reports to point to the new model.`,E:`Remove and recertify the report to force Power BI to re-execute all queries and retrieve fresh data.`}},answer:[`A`,`B`,`C`],alert:`Imprecise scenario question: a fix to a measure is applied by republishing the model with the same name, without needing a data refresh. A, B, C is kept as the most defensible answer.`,explanation:`Republishing a semantic model with the same name to the same workspace replaces the existing model, so all reports bound to it automatically use the corrected definition. If it was published under a different name or to another workspace, a new model was created and the other reports still point to the old one, which explains the stale data.

Reports can also show cached visual results until they are refreshed in the browser, and if the data itself must be updated from the source, a refresh of the semantic model (manual or scheduled) is required.`,incorrects_explanation:`• D: Publishing under a new name breaks the existing bindings and forces every report to be rebound, adding unnecessary work.
• E: Endorsement (certification) has no effect on query execution or data refresh.`,referencies:`Microsoft Learn – Publish semantic models and reports from Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-upload-desktop-files)
Microsoft Learn – Data refresh in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)`},109:{question:`Your organization has built a semantic model in Power BI using Import mode to analyze sales data from a SQL Server database. Users report that refresh times are increasing, and you need to optimize performance without losing the ability to perform complex calculations and use all visual types.

You are evaluating whether to switch to DirectQuery or Direct Lake mode.

Which combination of factors should guide your decision to move to Direct Lake instead of keeping Import mode?`,options:{type:`single`,answers:{A:`Direct Lake offers faster refresh times, eliminates redundant data copies, and maintains full support for all visual types and DAX calculations.`,B:`Direct Lake allows you to avoid Power BI Premium capacity requirements and provides better performance than Import for all scenarios.`,C:`Direct Lake is preferred because it requires no data transformation and automatically handles all data quality issues in the source system.`,D:`Direct Lake should be chosen only if your source is an Excel file, as it is optimized exclusively for Excel data sources.`,E:`Direct Lake eliminates the need for a gateway and works with all on-premises SQL Server instances without configuration.`}},answer:`A`,alert:`Option A is the most defensible, although 'full support for all DAX calculations' is a simplification: Direct Lake does not support calculated columns on Direct Lake tables and requires data in OneLake and Fabric capacity.`,explanation:`Direct Lake reads Delta tables in OneLake directly into the VertiPaq engine. A "refresh" is only a metadata operation (framing), so there is no long data import, no second copy of the data in the model, and query performance is close to Import mode, with DAX measures and all visuals supported.

Keep in mind that Direct Lake requires the data to be in a Fabric lakehouse or warehouse (so the SQL Server data must first be landed in OneLake) and a Fabric/Premium capacity, and it has some modeling limitations (for example, calculated columns on Direct Lake tables are not supported). Among the options, A is the only one that describes real benefits.`,incorrects_explanation:`• B: Direct Lake requires a Fabric (or Premium) capacity and is not faster than Import in every scenario.
• C: Data still has to be prepared and transformed into Delta tables; Direct Lake does not fix data quality issues.
• D: Direct Lake works with Delta tables in OneLake, not with Excel files.
• E: Direct Lake does not connect to on-premises SQL Server; the data must first be ingested into OneLake (for example with a pipeline, dataflow, or mirroring).`,referencies:`Microsoft Learn – Direct Lake overview (https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview)`},110:{question:`You are profiling data from a financial transaction system and discover that a column labeled 'TransactionAmount' contains a mix of numeric values, some text entries like 'N/A' and 'PENDING', and approximately 8% null values. Investigating further, you find that 'N/A' and 'PENDING' entries occur when transactions are still processing or have failed validation.

Which approach should you take to handle these data quality issues during the clean and transform phase?`,options:{type:`single`,answers:{A:`Replace all 'N/A' and 'PENDING' values with 0, and delete rows with null values to maintain numeric consistency.`,B:`Create a custom column that flags rows with 'N/A', 'PENDING', or null values; then decide whether to exclude, impute, or handle them separately based on your analysis requirements.`,C:`Leave all values as-is and apply formatting in the report layer to hide the non-numeric entries from end users.`,D:`Convert the entire column to text data type to accommodate all values, then transform it in DAX formulas during calculation.`,E:`Merge this column with another transaction column to dilute the invalid values and prevent them from skewing the data.`}},answer:`B`,alert:``,explanation:`'N/A' and 'PENDING' carry business meaning (transaction status). Flagging them in a separate column preserves that information, lets you convert the amount column to a numeric type (the flagged values become null), and lets you decide, based on requirements, whether to exclude, impute, or analyze those transactions separately.`,incorrects_explanation:`• A: Replacing with 0 and deleting rows distorts averages and counts and loses information about pending or failed transactions.
• C: Formatting in the report does not fix the data; the column cannot be aggregated as a number.
• D: A text column cannot be summed; pushing conversions into DAX is inefficient and error-prone.
• E: Merging columns does not address the problem and corrupts the data.`,referencies:`Microsoft Learn – Data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)
Microsoft Learn – Add a conditional column (https://learn.microsoft.com/en-us/power-query/add-conditional-column)`},111:{question:`You are designing a data model for a retail analytics solution with three tables: Transactions (fact table with sales amounts and dates), Products (dimension with product names and categories), and Calendar (a custom date table with fiscal year and day-of-week attributes).

You need to establish relationships so that users can analyze sales by product category and fiscal quarter.

Which relationship configurations are necessary to enable this analysis effectively? (Choose all that apply.)`,options:{type:`multiple`,answers:{A:`Create a one-to-many relationship between Products and Transactions on ProductID, with cross-filter direction set to single.`,B:`Create a one-to-many relationship between Calendar and Transactions on the date columns, with cross-filter direction set to both.`,C:`Create a many-to-many relationship between Products and Calendar to enable direct filtering across categories and fiscal periods.`,D:`Ensure the Calendar table is marked as a date table in the model so that time intelligence functions recognize fiscal period relationships.`,E:`Create separate one-to-one relationships for each fiscal quarter to allow granular filtering on specific time periods.`}},answer:[`A`,`B`,`D`],alert:`Option B proposes bidirectional filtering, which is neither necessary nor recommended (the original explanation itself says so). A, B, D is kept because B is the only option that creates the required relationship between Calendar and Transactions.`,explanation:`A star schema needs a one-to-many relationship from each dimension to the fact table: Products to Transactions (on ProductID) and Calendar to Transactions (on the date column). These two relationships let users slice sales by product category and fiscal quarter.

Marking Calendar as a date table makes time intelligence functions work reliably with the custom calendar.

Note that the best practice for the Calendar relationship is single cross-filter direction; bidirectional filtering is not required for this analysis, but B is the only option that creates the necessary Calendar–Transactions relationship.`,incorrects_explanation:`• C: Dimensions should not be related directly to each other; a many-to-many relationship between Products and Calendar creates ambiguous filter paths.
• E: One relationship to a date table with a fiscal quarter column covers every period; separate relationships per quarter are not possible or needed.`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
Microsoft Learn – Bi-directional relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering)
Microsoft Learn – Set and use date tables in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-date-tables)`},112:{question:`You have the following data in Power Query (exhibit): the table has the columns Month, MonthNumber, and one column per year (2019, 2020, 2021) that contains the sales values.

image/PL-300/PL-300-options-112-1.png

You need to create a report that meets the following requirements:

• Visualizes the Sales value over a period of years and months
• Adds a slicer for the month
• Adds a slicer for the year

Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-112-2.png`,answers:{1:`Rename the Attribute column as Year and the Value column as Sales.`,2:`Select the 2019, 2020, and 2021 columns.`,3:`Select Transpose.`,4:`Select the Month and MonthNumber columns.`,5:`Select Unpivot other columns.`}},answer:[`4`,`5`,`1`],alert:``,explanation:`The year values are stored as column headers (2019, 2020, 2021), so there is no Year column to use in a slicer or axis. Unpivoting turns those columns into rows.

Select the columns to keep (Month and MonthNumber) and choose Unpivot other columns. Power Query creates two columns, Attribute (the former header, i.e. the year) and Value (the sales amount). Finally rename them to Year and Sales. Unpivot other columns is also robust when new year columns are added later.

Transpose would swap rows and columns entirely and does not produce the required shape.`,incorrects_explanation:``,referencies:`Microsoft Learn – Unpivot columns (https://learn.microsoft.com/en-us/power-query/unpivot-column)`},113:{question:`You have the Power BI data model shown in the following exhibit.

image/PL-300/PL-300-options-113-1.png

For each of the following statements, select Yes if the statement is true. Otherwise, select No.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-113-2.png`,answers:{1:`Removing the LastUpdated column from the Sales table reduces the model size while still supporting the required analysis.`,2:`Removing the ProductID column from the Sales table reduces the model size while still supporting the required analysis.`,3:`Removing the ShipDate column from the Sales table reduces the model size while still supporting the required analysis.`}},answer:{1:!0,2:!1,3:!0},alert:`The PDF did not include the answer and the exhibit is cropped (the analysis requirements and all the columns/relationships are not visible). Yes/No/Yes has been deduced by assuming that the relationship with Date is by OrderDate and that no analysis by ship date is needed.`,explanation:`LastUpdated (like AuditID) is a technical audit column that is not used in relationships or analysis; removing it reduces the model size: Yes.

ProductID is the key of the relationship between Product and Sales; removing it would break the ability to analyze sales by product attributes such as ProductCategory: No.

The Date table is related to Sales through the order date, so ShipDate is not used in a relationship. If the analysis does not require ship dates, removing it reduces the model size (date columns usually have high cardinality): Yes.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},114:{question:`You use Power Query Editor to preview the data shown in the following exhibit.

image/PL-300/PL-300-options-114.png

The actual column names (metric_order, metric, actual, goal) are in row 3; rows 1 and 2 are empty.

To answer, select the appropriate options in the answer area.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"To configure the query to start on row 3, select [answer choice].":{1:`Keep top rows`,2:`Remove errors`,3:`Remove top rows`},"To use the values in row 3 as the column names, select [answer choice].":{1:`Rename`,2:`Replace values`,3:`Use first row as headers`}}},answer:{"To configure the query to start on row 3, select [answer choice].":`3`,"To use the values in row 3 as the column names, select [answer choice].":`3`},alert:``,explanation:`Remove top rows (with 2 rows) deletes the two empty rows at the top, so the row with the column names becomes the first row. Keep top rows would do the opposite, and Remove errors only removes rows with error values.

Use first row as headers then promotes the values of that row (metric_order, metric, actual, goal) to column names. Rename would require renaming each column manually, and Replace values changes cell contents, not headers.`,incorrects_explanation:``,referencies:`Microsoft Learn – Reduce rows (https://learn.microsoft.com/en-us/power-query/reduce-rows)
Microsoft Learn – Promote or demote column headers (https://learn.microsoft.com/en-us/power-query/table-promote-demote-headers)`},115:{question:`You plan to create a Power BI semantic model named Model1 that will contain data from an Azure SQL database. Model1 will have the following tables.

image/PL-300/PL-300-options-115-1.png

You create DimDate and DimProduct by using Import storage mode.

You need to configure the storage mode for each remaining table. The solution must meet the following requirements:

• The data in FactSales must be available within five minutes of being available in the source data.
• The query response time for reports connected to the model must be minimized.

Which storage mode should you configure for each table? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{DimCustomer:{1:`DirectQuery`,2:`Dual`,3:`Import`},FactSales:{1:`DirectQuery`,2:`Dual`,3:`Import`},FactMarketingEmail:{1:`DirectQuery`,2:`Dual`,3:`Import`}},answer_image:`image/PL-300/PL-300-options-115-2.png`},answer:{DimCustomer:`2`,FactSales:`1`,FactMarketingEmail:`3`},alert:``,explanation:`FactSales: 500 million rows that change every minute and must be available within five minutes. Import refreshes cannot run that often, so the table must use DirectQuery.

DimCustomer: it filters both FactSales (DirectQuery) and FactMarketingEmail (Import). Dual lets the engine use it as DirectQuery when joined to FactSales (avoiding limited relationships, enabling native joins at the source) and as Import when queried alone or with Import tables, which minimizes response time.

FactMarketingEmail: small (10,000 rows) and changes once daily, so Import gives the best query performance.`,incorrects_explanation:``,referencies:`Microsoft Learn – Manage storage mode in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode)
Microsoft Learn – Model relationships in Power BI Desktop (limited relationships) (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},116:{question:`You need to create a semantic model in Power BI Desktop. The solution must meet the following requirements:

• The model must contain a table named Orders that has one row per order. Each row will contain the total amount per order.
• The orders must be filtered to the selected CustomerID value.
• Users must select the CustomerID value from a list.
• The list of customers must come from an OData source.

Which three objects should you create in Power Query Editor? Each correct answer presents part of the solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`an Orders query that has a single column containing a list of customers`,B:`a parameter for CustomerID that uses a query to populate the suggested values`,C:`an Orders query that has a filter on CustomerID`,D:`a Customers query that has a single column containing a list of customer IDs`,E:`a Customers query that has a filter on CustomerID`,F:`a parameter for CustomerID that uses manually entered values to populate the suggested values`}},answer:[`B`,`C`,`D`],alert:``,explanation:`Create a Customers query from the OData source that returns a single column of customer IDs (converted to a list); this list provides the values users choose from.

Create a CustomerID parameter whose Suggested values option is set to Query, pointing to that list, so users pick the value from the list.

Finally, filter the Orders query on CustomerID using the parameter, so the Orders table only contains the orders for the selected customer.`,incorrects_explanation:`• A: The Orders query must contain one row per order with the total amount, not a list of customers.
• E: The customer list must contain all customers to select from; filtering it on the parameter would be circular.
• F: Manually entered values would not come from the OData source as required.`,referencies:`Microsoft Learn – Using parameters (https://learn.microsoft.com/en-us/power-query/power-query-query-parameters)`},117:{question:`You use Power Query Editor to create a query named Products. Products returns the results shown in the following table.

image/PL-300/PL-300-options-117.png

ProductCategory | ProductIDList
Bikes | 1,2,3,5,7
Components | 4,6,8,10
Clothing | 9,11,12,13,14

You need to shape the data to display a single combination of ProductCategory and ProductID on each row.

How should you configure the ProductIDList column? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"Split column":{1:`By delimiter`,2:`By positions`,3:`By number of characters`},"Advanced options":{1:`Set Split into to Columns.`,2:`Set Split into to Rows.`,3:`Set Quote character to None.`,4:`Set Number of columns to split into to 5.`}}},answer:{"Split column":`1`,"Advanced options":`2`},alert:``,explanation:`The product IDs are a comma-separated list of variable length, so the column must be split by the comma delimiter (positions or number of characters would not work because the IDs have different lengths and counts).

To get one ProductCategory/ProductID combination per row, set the advanced option Split into to Rows. Power Query then creates one row per ID and repeats the ProductCategory value. Splitting into columns (or a fixed 5 columns) would keep one row per category and leave nulls for categories with fewer IDs.`,incorrects_explanation:``,referencies:`Microsoft Learn – Split columns by delimiter (https://learn.microsoft.com/en-us/power-query/split-columns-delimiter)`},118:{question:`You need to use Power BI to create a visual that will allow users to compare the sales performance of five sales regions for the current month.

Which visual should you use?`,options:{type:`single`,answers:{A:`a stacked bar chart`,B:`a 100% stacked bar chart`,C:`a waterfall chart`,D:`a line chart`}},answer:`A`,alert:``,explanation:`Comparing a measure across a small number of categories (five regions) for a single period is a categorical comparison, which is best shown with a bar chart. With Region on the axis and Sales as the value, a stacked bar chart shows one bar per region, making the comparison straightforward.`,incorrects_explanation:`• B: A 100% stacked bar chart normalizes every bar to 100%, so absolute sales between regions cannot be compared.
• C: A waterfall chart shows how positive and negative changes add up to a running total, not a side-by-side comparison of categories.
• D: A line chart is designed for trends over time; a single month gives no time series.`,referencies:`Microsoft Learn – Visualization types in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualizations-overview)`},119:{question:`You have a Power BI semantic model that contains a table named Item. The Item table contains a column named Quantity.

You need to create a DAX query that meets the following requirements:

• The rank of items must be calculated according to the values in Quantity.
• Ranking must NOT be skipped if two or more items have the same value in Quantity.
• If an item is unfiltered, the total of Quantity must display a blank value.

How should you complete the DAX formula? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.

Item Quantity Rank =
IF (
    [Box 1] ( 'Item'[Item] ),
    RANKX (
        ALL ( 'Item'[Item] ),
        [Quantity],
        ,
        ,
        [Box 2]
    )
)`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`CALCULATE`,2:`HASONEVALUE`,3:`SELECTEDVALUE`,4:`WINDOW`},"Box 2":{1:`DEFAULT`,2:`DENSE`,3:`FIRST`,4:`SKIP`}}},answer:{"Box 1":`2`,"Box 2":`2`},alert:``,explanation:`Box 1: HASONEVALUE('Item'[Item]) returns TRUE only when exactly one item is in the filter context. At the total level (item unfiltered) it returns FALSE, so the IF returns BLANK, as required. SELECTEDVALUE returns the item name (text), not a TRUE/FALSE condition, and CALCULATE/WINDOW do not test the filter context.

Box 2: the fifth argument of RANKX controls ties. DENSE gives the next rank immediately after a tie (1, 2, 2, 3), so no rank values are skipped. SKIP (the default) would produce 1, 2, 2, 4.`,incorrects_explanation:``,referencies:`Microsoft Learn – RANKX function (DAX) (https://learn.microsoft.com/en-us/dax/rankx-function-dax)
Microsoft Learn – HASONEVALUE function (DAX) (https://learn.microsoft.com/en-us/dax/hasonevalue-function-dax)`},120:{question:`You have a Fabric workspace named Workspace1 and a group named Group1.

You need to ensure that the members of Group1 are notified when there are issues in Workspace1. The solution must follow the principle of least privilege.

What should you do?`,options:{type:`single`,answers:{A:`Assign Group1 the Member role for Workspace1.`,B:`Assign Group1 the Admin role.`,C:`Update the contact list to include Group1.`,D:`Assign Group1 the Contributor role for Workspace1.`}},answer:`C`,alert:``,explanation:`Each workspace has a Contact list setting (Workspace settings > General). The users and groups in the contact list receive notifications about workspace issues, such as problems with items in the workspace.

Adding Group1 to the contact list notifies its members without granting any access to the workspace content, which satisfies the principle of least privilege.`,incorrects_explanation:`• A: The Member role grants broad permissions to content and sharing; it is not needed for notifications.
• B: Admin is the most privileged workspace role and violates least privilege.
• D: Contributor grants permission to create and edit content, which is not required to receive notifications.`,referencies:`Microsoft Learn – Workspace settings – contact list (https://learn.microsoft.com/en-us/fabric/fundamentals/workspaces#workspace-settings)
Microsoft Learn – Roles in workspaces in Microsoft Fabric (https://learn.microsoft.com/en-us/fabric/fundamentals/roles-workspaces)`},121:{question:`You have a semantic model that connects to a streaming data source. The data source is updated frequently.

You need to create a Power BI report that meets the following requirements:

• Supports real-time analytics
• Minimizes performance impact on the data source
• Displays the most recent data without performing a data refresh

Which connectivity mode should you use for the semantic model?`,options:{type:`single`,answers:{A:`push mode`,B:`import mode`,C:`LiveConnect mode`,D:`DirectQuery mode`}},answer:`A`,alert:`The original gave D (DirectQuery). DirectQuery sends queries to the source on every interaction and therefore does not minimize the impact on the source; push mode (streaming data sent to Power BI) shows the data in real time without a refresh or load on the source.`,explanation:`With a push semantic model, the streaming source pushes new rows into Power BI through the REST API (or a streaming tool). The data is stored in Power BI, so visuals and dashboard tiles show the latest data in real time without any scheduled refresh.

Because report queries are answered from the pushed data stored in Power BI, no queries are sent back to the source, which minimizes the performance impact on the data source.`,incorrects_explanation:`• B: Import mode shows data only as of the last refresh, so it requires refreshes to display new data.
• C: Live connection connects to an existing Analysis Services model or published semantic model, not to a streaming source.
• D: DirectQuery shows current data, but every visual interaction sends queries to the source, which increases the load on the data source instead of minimizing it.`,referencies:`Microsoft Learn – Real-time streaming in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/service-real-time-streaming)`},122:{question:`You use Power Query Editor to preview the data in a column named Resource Location. The column statistics and value distributions of Resource Location appear as shown in the following exhibit.

image/PL-300/PL-300-options-122.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"There are [answer choice] values that occur only once in Resource Location.":{1:`0`,2:`13`,3:`2,863`},"The value that occurs the most frequently is [answer choice].":{1:`EU North`,2:`Middle East And Africa`,3:`US East`,4:`ZA North`}}},answer:{"There are [answer choice] values that occur only once in Resource Location.":`1`,"The value that occurs the most frequently is [answer choice].":`3`},alert:``,explanation:`In column statistics, Unique counts the values that appear exactly once, whereas Distinct counts the number of different values. The exhibit shows Distinct = 13 but Unique = 0, so no value occurs only once.

The value distribution chart is sorted by frequency, and US East has by far the longest bar, so it is the most frequent value. EU North and ZA North are only the alphabetical Min and Max values.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},123:{question:`You are creating a Power BI report by using Power BI Desktop.

You need to include a visual that identifies trends and other useful information automatically. The visual must update based on selections in other visuals.

Which type of visual should you use?`,options:{type:`single`,answers:{A:`key influencers`,B:`decomposition tree`,C:`smart narrative`,D:`Q&A`}},answer:`C`,alert:``,explanation:`The smart narrative visual automatically generates a text summary of the visuals and data on the page, highlighting key takeaways and trends. The narrative is dynamic: it updates when users cross-filter or select data points in other visuals.`,incorrects_explanation:`• A: Key influencers explains which factors drive a specific metric; it does not summarize trends in the report.
• B: The decomposition tree lets users drill into a measure across dimensions; it does not write an automatic summary of trends.
• D: Q&A answers natural-language questions typed by users; it does not automatically identify trends.`,referencies:`Microsoft Learn – Create smart narrative summaries (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-smart-narrative)`},124:{question:`You have a Fabric workspace. You need to create two reports that meet the following requirements:

• Report1: Optimized for printing and can be delivered to users via a scheduled email subscription
• Report2: Optimized for dynamic user interactivity

Which format should you use for each report? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-124.png`,answers:{Report1:{1:`Microsoft SQL Server Reporting Services (SSRS) (.rdlc)`,2:`Power BI (.pbix)`,3:`Power BI paginated (.rdl)`},Report2:{1:`Microsoft SQL Server Reporting Services (SSRS) (.rdlc)`,2:`Power BI (.pbix)`,3:`Power BI paginated (.rdl)`}}},answer:{Report1:`3`,Report2:`2`},alert:``,explanation:`Report1: paginated reports (.rdl), created with Power BI Report Builder, are pixel-perfect and designed to be printed or exported (PDF, Word, Excel). They can be published to a Fabric workspace and delivered through scheduled email subscriptions.

Report2: Power BI reports (.pbix) are optimized for interactive exploration with slicers, cross-filtering, drill-down and tooltips.

SSRS client report definition files (.rdlc) are used by the ReportViewer control in custom applications and cannot be published to the Power BI service.`,incorrects_explanation:``,referencies:`Microsoft Learn – What are paginated reports in Power BI? (https://learn.microsoft.com/en-us/power-bi/paginated-reports/paginated-reports-report-builder-power-bi)
Microsoft Learn – When to use paginated reports in Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/report-paginated-or-power-bi)`},125:{question:`Which type of dimension is represented by Dim Address?`,options:{type:`single`,answers:{A:`role-playing dimension`,B:`degenerate dimension`,C:`junk dimension`,D:`Type 2 slowly changing dimension (SCD)`}},answer:`A`,alert:`The original question text does not include the exhibit of the model; A (role-playing dimension, typically billing and shipping address) is kept as the most likely answer.`,explanation:`A role-playing dimension is a single dimension table that is related to a fact table several times, each relationship representing a different role. An address dimension typically plays several roles, for example billing address and shipping address, just as a date dimension plays the roles of order date, ship date and due date.

In Power BI only one of those relationships can be active; the others are inactive and activated with USERELATIONSHIP, or the dimension is loaded once per role.`,incorrects_explanation:`• B: A degenerate dimension is an attribute (such as an order number) stored directly in the fact table without its own dimension table.
• C: A junk dimension groups unrelated low-cardinality flags and indicators into one table.
• D: A Type 2 SCD keeps history by adding new rows when attribute values change; nothing in the question indicates versioned history.`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},126:{question:`You have a semantic model named Model1 that will be used to support reports viewed in the Power BI service. Model1 contains data from the following sources:

• An Azure SQL database that is accessible only via a private endpoint
• A Microsoft Excel file stored in Microsoft SharePoint Online
• A Microsoft SQL Server database in a private datacenter

You need to publish Model1 and schedule the model to refresh 12 times a day.

How many data sources require a data gateway, and which license mode will the workspace require to support the scheduled refresh? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-126.png`,answers:{"Data sources":{1:`1`,2:`2`,3:`3`},"License mode":{1:`Embedded`,2:`Premium Per User (PPU)`,3:`Pro`}}},answer:{"Data sources":`2`,"License mode":`2`},alert:``,explanation:`Data sources: the on-premises SQL Server database requires a gateway. The Azure SQL database is reachable only through a private endpoint, so the Power BI service cannot reach it over the public network and also needs a gateway (an on-premises data gateway inside the network or a virtual network data gateway). SharePoint Online is a cloud source reachable directly by the service, so it needs no gateway. Total: 2.

License mode: a Pro (shared capacity) workspace allows at most 8 scheduled refreshes per day. Premium Per User allows up to 48 per day, so 12 refreshes require PPU (or a Premium/Fabric capacity). Embedded is not the appropriate choice for an internal workspace refresh requirement.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data refresh in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)
Microsoft Learn – What is a virtual network (VNet) data gateway? (https://learn.microsoft.com/en-us/data-integration/vnet/overview)`},127:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have a data source that contains a column. The column contains case sensitive data. You have a Power BI semantic model in DirectQuery mode. You connect to the model and discover that it contains undefined values and errors.

You need to resolve the issue.

Solution: You implicitly convert the values into the required type.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`The undefined values and errors are caused by the case-sensitive data: the Power BI (VertiPaq/DAX) engine is case-insensitive, so values that differ only by case (for example "ABC" and "abc") are treated as the same value, which produces unexpected results and errors in a DirectQuery model.

Implicit type conversion does not address casing; the data type of the values is not the problem. The values must be normalized (for example, converted to the same case) in the source or in a foldable transformation so that the model receives consistent values.`,incorrects_explanation:``,referencies:`Microsoft Learn – DirectQuery in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about)`},128:{question:`You have a semantic model that has the relationships shown in the following exhibit.

image/PL-300/PL-300-options-128.png

From: table (column) | Relationship | To: table (column) | Status
FactOrderDetails (CustomerID) | Many-to-one (*:1), single | DimCustomer (CustomerID) | Active
FactOrderDetails (OrderDate) | Many-to-one (*:1), single | DimDate (Date) | Active
FactOrderDetails (ShippedDate) | Many-to-one (*:1), single | DimDate (Date) | Inactive
FactOrderDetails (RequiredDate) | Many-to-one (*:1), single | DimDate (Date) | Inactive
FactOrderDetails (ProductID) | Many-to-one (*:1), single | DimProducts (ProductID) | Active

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"DimDate is a [answer choice] dimension.":{1:`degenerate`,2:`role-playing`,3:`snowflake`},"Filtering DimDate to a specific date will [answer choice].":{1:`filter FactOrderDetails on OrderDate`,2:`filter FactOrderDetails on RequiredDate`,3:`filter FactOrderDetails on ShippedDate`,4:`not filter FactOrderDetails`}}},answer:{"DimDate is a [answer choice] dimension.":`2`,"Filtering DimDate to a specific date will [answer choice].":`1`},alert:``,explanation:`DimDate is related to FactOrderDetails three times (OrderDate, ShippedDate and RequiredDate). One dimension that plays several roles for the same fact table is a role-playing dimension.

Only one relationship between two tables can be active. The OrderDate relationship is active, while ShippedDate and RequiredDate are inactive, so a filter on DimDate propagates to FactOrderDetails through OrderDate. The inactive relationships are used only when a measure activates them with USERELATIONSHIP.`,incorrects_explanation:``,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive)`},129:{question:`You have a Power BI semantic model that imports data from a Microsoft SQL Server database and an Oracle database. The semantic model is deployed to the Power BI service. Parameters are already used for the SQL Server data source.

You are planning to make changes to the semantic model that will ensure consistent behavior across all the data sources.

You need to enable parameterization for the Oracle data source. The solution must minimize changes to the existing model.

What should you do?`,options:{type:`single`,answers:{A:`From the Power BI service, set a parameter value for the model.`,B:`From the Power BI service, modify the parameters of the SQL Server data source.`,C:`From Power BI Desktop, modify the Oracle data source to use a parameter, and then republish the model to the Power BI service.`,D:`From the Power BI service, create a new semantic model that uses the existing model as a data source, and then parameterize the new model.`}},answer:`C`,alert:``,explanation:`Query parameters are defined in Power Query, and the Source step of a query must reference them. The Oracle source does not use a parameter yet, so you must edit its query in Power BI Desktop to reference a parameter and republish the model. After that, the parameter value can be managed from the semantic model settings in the service, just like the SQL Server parameters.`,incorrects_explanation:`• A: In the service you can only change values of parameters that already exist; you cannot create a parameter for the Oracle source.
• B: Changing the SQL Server parameters does not affect the Oracle source.
• D: A new chained model adds unnecessary complexity and does not parameterize the Oracle connection of the existing model.`,referencies:`Microsoft Learn – Using query parameters in Power Query (https://learn.microsoft.com/en-us/power-query/power-query-query-parameters)`},130:{question:`You have a dashboard that contains tiles pinned from a single report as shown in the Original Dashboard exhibit.

You need to modify the dashboard to appear as shown in the Modified Dashboard exhibit.

What should you do?`,options:{type:`single`,answers:{A:`Create a custom CSS file.`,B:`Edit the details of each tile.`,C:`Change the dashboard theme.`,D:`Change the report theme.`}},answer:`C`,alert:`The exhibits (Original/Modified Dashboard) are not included in the PDF; C is kept, the usual answer when the change affects the appearance of all the tiles.`,explanation:`A dashboard theme (Edit > Dashboard theme in the Power BI service) changes the colors and background of all tiles on the dashboard at once, for example switching to the Dark theme or a custom JSON theme. It is applied to the dashboard independently of the report that the tiles were pinned from.`,incorrects_explanation:`• A: Power BI dashboards do not support custom CSS.
• B: Tile details only change the title, subtitle, link and similar properties of one tile, not the overall appearance of the dashboard.
• D: Changing the report theme does not restyle tiles that are already pinned to a dashboard.`,referencies:`Microsoft Learn – Use dashboard themes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-themes)`},131:{question:`You have a Power BI Desktop semantic model that contains a table named Sales. Sales contains the following columns:

• OrderDate
• OrderID
• ProductID
• SalesAmount

You create a visual that shows the SalesAmount field over time. You discover an outlier in the SalesAmount column.

You need to ensure that the outlier influences the visual as little as possible. The solution must ensure that the visual still displays overall trends in the data.

What should you do?`,options:{type:`single`,answers:{A:`Create a new column that divides SalesAmount by the highest SalesAmount value.`,B:`Enable anomaly detection for the visual.`,C:`For the SalesAmount field, set the aggregate type to Average.`,D:`For the SalesAmount field, set the aggregate type to Median.`}},answer:`D`,alert:``,explanation:`The median is the middle value of the data and is robust to extreme values: a single outlier barely changes it. Aggregating SalesAmount by Median therefore minimizes the influence of the outlier while still showing the trend over time.`,incorrects_explanation:`• A: Dividing by the maximum (which is the outlier) just rescales all values; the shape of the line and the outlier's influence stay the same.
• B: Anomaly detection highlights anomalies and explains them but does not reduce their influence on the plotted values.
• C: The average is strongly affected by extreme values.`,referencies:`Microsoft Learn – Work with aggregates (sum, average, and so on) in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/service-aggregates)`},132:{question:`You create a Fabric workspace named Workspace1. You publish a semantic model and a report to Workspace1.

You need to configure Workspace1 to meet the following requirements:

• Provide access to a group named Sales.
• Ensure that Sales can invite other users to Workspace1.
• Follow the principle of least privilege.

Which role should you assign to Sales?`,options:{type:`single`,answers:{A:`Contributor`,B:`Member`,C:`Viewer`,D:`Admin`}},answer:`B`,alert:``,explanation:`Member is the lowest workspace role that can add other users to the workspace (members can add users with Member, Contributor or Viewer roles). Admin can also do it but additionally manages the workspace settings and other admins, so Member is the least-privileged role that meets the requirement.`,incorrects_explanation:`• A: Contributors can create and edit content but cannot add users to the workspace.
• C: Viewers have read-only access and cannot add users.
• D: Admin can add users but grants more privileges than needed.`,referencies:`Microsoft Learn – Roles in workspaces in Microsoft Fabric (https://learn.microsoft.com/en-us/fabric/fundamentals/roles-workspaces)`},133:{question:`You have a Microsoft Power BI semantic model that contains three tables named Orders, Date, and City. There is a one-to-many relationship between Date and Orders and between City and Orders.

The model contains two row-level security (RLS) roles named Role1 and Role2. Role1 contains the following filter.

City[State Province] = "Kentucky"

Role2 contains the following filter.

Date[Calendar Year] = 2020

If a user is a member of both Role1 and Role2, what data will they see in a report that uses the model?`,options:{type:`single`,answers:{A:`The user will receive an error and will not be able to see the data in the report.`,B:`The user will only see data for which the State Province value is Kentucky.`,C:`The user will only see data for which the State Province value is Kentucky and the Calendar Year is 2020.`,D:`The user will see data for which the State Province value is Kentucky or where the Calendar Year is 2020.`}},answer:`D`,alert:``,explanation:`RLS roles are additive: when a user belongs to several roles, the rows they can see are the union of the rows allowed by each role. The user therefore sees the Orders rows where the state is Kentucky OR the calendar year is 2020.`,incorrects_explanation:`• A: Membership in multiple roles is supported and does not produce an error.
• B: This ignores the rows granted by Role2.
• C: Filters from different roles are combined with OR (union), not AND (intersection).`,referencies:`Microsoft Learn – Row-level security (RLS) guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance)
Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)`},134:{question:`You are creating a Power BI single-page report. Some users will navigate the report by using a keyboard, and some users will navigate the report by using a screen reader.

You need to ensure that the users can consume content on a report page in a logical order.

What should you configure on the report page?`,options:{type:`single`,answers:{A:`the X position`,B:`the layer order`,C:`the tab order`,D:`the bookmark order`}},answer:`C`,alert:``,explanation:`The tab order (View > Selection pane > Tab order) determines the sequence in which keyboard users move between visuals with the Tab key, and the order in which screen readers announce them. Setting it to match the visual layout lets these users consume the page in a logical order; decorative elements can also be hidden from the tab order.`,incorrects_explanation:`• A: The X position changes where a visual is placed on the canvas but does not define the navigation sequence.
• B: Layer order controls which visuals appear in front of others, not the keyboard/screen reader order.
• D: Bookmark order affects bookmark navigation, not movement between visuals on a page.`,referencies:`Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports)`},135:{question:`You have a Power BI semantic model that contains two tables named Sales and Date. The Sales table contains three measures named Order Quantity, Product Cost, and Sales Amount.

You need to create the visual shown in the following exhibit.

image/PL-300/PL-300-options-135.png

In which section of the Fields well should you place the measures?`,options:{type:`single`,answers:{A:`Rows`,B:`Values`,C:`Columns`,D:`Drill through`}},answer:`B`,alert:``,explanation:`The exhibit is a matrix with years as columns and the three measures as rows. Measures are always placed in the Values well of a matrix; Year goes in Columns. To display the measures as rows, turn on the Switch values to rows option (Format > Values > Options).`,incorrects_explanation:`• A: The Rows well accepts columns (grouping fields), not measures.
• C: The Columns well holds the year field, not the measures.
• D: Drill-through fields define drill-through targets and do not display values in the visual.`,referencies:`Microsoft Learn – Create a matrix visual in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/desktop-matrix-visual)`},136:{question:`You have a Power BI report. You plan to use the Analyze feature to explain unusual distributions in visuals.

You need to identify insights in the data.

What should you do?`,options:{type:`single`,answers:{A:`Right-click a data point on a visual, and then select Analyze.`,B:`Select the visual, and then select Get insights in the action bar.`,C:`Create a scatter chart, and then add a trend line to the chart.`,D:`Create a forecast by using the Analytics pane.`}},answer:`A`,alert:``,explanation:`The Analyze feature is opened by right-clicking a data point in a visual and selecting Analyze, then choosing Explain the increase/decrease or Find where this distribution is different. Power BI runs machine learning over the data and returns insight visuals that explain the distribution.`,incorrects_explanation:`• B: Get insights (Quick insights) is a separate feature that scans a report or model for insights; it is not the Analyze feature on a data point.
• C: A trend line shows the overall trend but does not explain unusual distributions.
• D: Forecasting predicts future values; it does not explain distributions.`,referencies:`Microsoft Learn – Apply insights in Power BI to explain fluctuations in visuals (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-insights)`},137:{question:`You have a semantic model that contains two tables named DimCustomer and FactOrderDetails. The primary key of DimCustomer is CustomerID. FactOrderDetails contains a column named CustomerID that can be used to relate to DimCustomer. Multiple rows in FactOrderDetails possibly have the same CustomerID value.

You need to create a relationship from FactOrderDetails to DimCustomer. The solution must optimize query performance.

What should you create?`,options:{type:`single`,answers:{A:`an active, single-direction, many-to-one relationship`,B:`an active, single-direction, one-to-many relationship`,C:`an active, bi-directional, many-to-one relationship`,D:`an inactive, single-direction, one-to-many relationship`}},answer:`A`,alert:``,explanation:`From FactOrderDetails (many rows per customer) to DimCustomer (unique CustomerID), the cardinality is many-to-one. The relationship must be active so filters propagate automatically, and single-direction filtering (from DimCustomer to FactOrderDetails) gives the best performance and avoids ambiguity.`,incorrects_explanation:`• B: Seen from FactOrderDetails to DimCustomer, the cardinality is many-to-one, not one-to-many.
• C: Bi-directional filtering adds overhead and possible ambiguity; it should be used only when required.
• D: An inactive relationship does not propagate filters unless activated with USERELATIONSHIP.`,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Bi-directional relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering)`},138:{question:`You have a Power BI report that contains a clustered bar chart. The chart has an X-axis named Sales and a Y-axis named Year. The chart displays sales data for the years 2020 through 2024.

You need to create a visual calculation to show a cumulative total of sales that is equal to the sum of the current year's sales plus all the sales from the previous years.

Which DAX expression should you use?`,options:{type:`single`,answers:{A:`CALCULATE ( [Sales], 'Date'[Year] = MAX ( 'Date'[Year] ) )`,B:`RUNNINGSUM ( [Year] )`,C:`RUNNINGSUM ( [Sales] )`,D:`MOVINGAVERAGE ( [Sales], 4 )`}},answer:`C`,alert:``,explanation:`Visual calculations operate on the fields in the visual. RUNNINGSUM([Sales]) adds the Sales value of each year to the values of all previous years along the visual's axis (Year), which produces the cumulative total.`,incorrects_explanation:`• A: This returns only the sales of the current year, not a cumulative total.
• B: It accumulates the Year values instead of Sales.
• D: A moving average returns averages over a window, not a cumulative sum.`,referencies:`Microsoft Learn – Using visual calculations (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-visual-calculations-overview)
Microsoft Learn – RUNNINGSUM function (DAX) (https://learn.microsoft.com/en-us/dax/runningsum-function-dax)`},139:{question:`You plan to create a Power BI semantic model named Model1 that will contain data from an Azure SQL database. Model1 will have the following tables.

image/PL-300/PL-300-options-139.png

For the last three days, refresh in Power BI has failed, and you receive the following error message: "You have reached the maximum allowable memory allocation for your tier. Consider upgrading to a tier with more available memory."

You need to resolve the error and ensure that query response times are minimized for end users.

What should you do?`,options:{type:`single`,answers:{A:`Merge the Sales person and Invoice tables based on the SalesPersonId column.`,B:`Change the Invoice table to a composite table that contains historical data as a DirectQuery table and hot data as an import table, and then partition the table.`,C:`Change the Invoice table to a DirectQuery table and read the data live from the source, retaining only the dimension tables as import tables.`,D:`Reduce the size of the Invoice table by summarizing sales by Product, Sales person, Calendar, and Customer.`}},answer:`B`,alert:`The image of the tables in the PDF (DimCustomer, FactSales...) does not match the question text (which talks about Invoice and Sales person); B (hybrid table) is kept, although it is a disputed question and option D could also be defended if the detail per invoice is not needed.`,explanation:`The refresh fails because the imported fact table (Invoice) exceeds the memory available for the capacity tier. A hybrid table (incremental refresh with real-time/DirectQuery partitions) keeps the most recent, frequently queried data in Import partitions and leaves the large historical part in DirectQuery. This reduces the memory consumed by the model while keeping fast Import performance for most queries.

Partitioning also means that each refresh processes only the hot partitions instead of reloading the full table.`,incorrects_explanation:`• A: Merging a dimension into the fact table increases the size of the fact table and makes the memory problem worse.
• C: Making the whole Invoice table DirectQuery fixes the memory error but every query goes to the source, so response times are not minimized.
• D: Summarizing loses the invoice-level detail required by the model.`,referencies:`Microsoft Learn – Incremental refresh and real-time data for semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview)
Microsoft Learn – Use composite models in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-composite-models)`},140:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

The tables have the following relationships.

image/PL-300/PL-300-options-140.png

From table | From column | To table | To column | Relationship
Sales | SalespersonID | Salesperson | SalespersonID | Active
Sales | CityID | CityData | CityID | Active

You have 100 salespeople in 10,000 cities. Each salesperson sells in multiple cities. You import one million rows into the Sales table.

You need to reduce the size of Model1. The solution must ensure that you can analyze the total number of sales by salesperson per city.

Solution: You remove the Salesperson table.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:`Question from a series with incomplete context in the PDF; B is kept because the Salesperson table is small and needed to analyze by salesperson.`,explanation:`Analyzing sales by salesperson requires the salesperson attributes (such as the salesperson name) stored in the Salesperson table. With only 100 rows, the Salesperson table contributes almost nothing to the model size, so removing it does not meaningfully reduce the model and loses information needed for the analysis.

Size reductions should focus on the large Sales fact table, for example by removing columns that are not needed (such as ProductID).`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},141:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

The tables have the following relationships.

image/PL-300/PL-300-options-141.png

From table | From column | To table | To column | Relationship
Sales | SalespersonID | Salesperson | SalespersonID | Active
Sales | CityID | CityData | CityID | Active

You have 100 salespeople in 10,000 cities. Each salesperson sells in multiple cities. You import one million rows into the Sales table.

You need to reduce the size of Model1. The solution must ensure that you can analyze the total number of sales by salesperson per city.

Solution: You summarize the data in the Sales table by SalesPersonID.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Summarizing the Sales table only by SalesPersonID removes CityID from the grain of the table. The model could then report sales by salesperson but no longer by salesperson per city, so the requirement is not met. A valid summarization would have to keep both SalesPersonID and CityID.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},142:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

The tables have the following relationships.

image/PL-300/PL-300-options-142.png

From table | From column | To table | To column | Relationship
Sales | SalespersonID | Salesperson | SalespersonID | Active
Sales | CityID | CityData | CityID | Active

You have 100 salespeople in 10,000 cities. Each salesperson sells in multiple cities. You import one million rows into the Sales table.

You need to reduce the size of Model1. The solution must ensure that you can analyze the total number of sales by salesperson per city.

Solution: You remove the ProductID column from the Sales table.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`ProductID is not needed to analyze the number of sales by salesperson per city. Removing an unneeded column from the one-million-row fact table reduces the model size (fewer columns to store and compress) while SalespersonID and CityID, and their relationships, remain available for the required analysis.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},143:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

The tables have the following relationships.

image/PL-300/PL-300-options-143.png

From table | From column | To table | To column | Relationship
Sales | SalespersonID | Salesperson | SalespersonID | Active
Sales | CityID | CityData | CityID | Active

You have 100 salespeople in 10,000 cities. Each salesperson sells in multiple cities. You import one million rows into the Sales table.

You need to reduce the size of Model1. The solution must ensure that you can analyze the total number of sales by salesperson per city.

Solution: You remove the CityID column from the Sales table.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`CityID is the key that relates Sales to CityData. Removing it breaks the relationship and makes it impossible to analyze sales per city, so the requirement is not met.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},144:{question:`You have created a measure called TotalRevenue using SUM(Sales[SalesAmount]). Business users want to see total revenue for the current year, but only for products in the 'Premium' category, and this filter should persist even when other slicers on the report are changed.

You are implementing this using a CALCULATE formula. Which DAX formula correctly implements this requirement?`,options:{type:`single`,answers:{A:`CALCULATE(SUM(Sales[SalesAmount]), Products[Category]="Premium", YEAR(TODAY())=YEAR(MAX(Calendar[Date])))`,B:`SUM(Sales[SalesAmount]) + FILTER(Products, Products[Category]="Premium")`,C:`SUMIF(Products[Category], "Premium", Sales[SalesAmount]) + YEAR(Calendar[Date])`,D:`SUM(FILTER(Sales, YEAR(Sales[SalesDate])=YEAR(TODAY()))) for Products[Category]="Premium"`,E:`CALCULATE(SUM(Sales[SalesAmount]), ALL(Products), Products[Category]="Premium")`}},answer:`A`,alert:`A is kept because it is the only option that applies both conditions (Premium and current year), but as written it is not valid DAX (MAX inside a Boolean filter of CALCULATE); the explanation includes the correct form.`,explanation:`CALCULATE evaluates the aggregation in a modified filter context. Option A is the only one that applies both required conditions: a filter on the Premium category (which overrides any slicer on the category column) and a filter for the current year.

Note: as written, option A is not strictly valid DAX, because a Boolean filter argument of CALCULATE cannot contain an aggregation such as MAX. A working version of the same idea is:

Premium Revenue CY =
CALCULATE (
    SUM ( Sales[SalesAmount] ),
    Products[Category] = "Premium",
    YEAR ( 'Calendar'[Date] ) = YEAR ( TODAY () )
)`,incorrects_explanation:`• B: Adds a table returned by FILTER to a number, which is invalid DAX.
• C: SUMIF is an Excel function, not a DAX function, and the year logic is meaningless.
• D: Pseudo-code; not valid DAX syntax.
• E: Filters the Premium category but has no current-year condition, so it does not meet the requirement.`,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)`},145:{question:`You have published a Power BI report to a workspace, and your manager needs to receive an automated email each Monday morning summarizing last week's sales performance. You also need to ensure that a specific subset of users can view the report, while others see a version filtered to their region.

Which features should you configure to meet both requirements?`,options:{type:`single`,answers:{A:`Configure a subscription for your manager's email, and implement row-level security (RLS) roles to filter the report by region for different users.`,B:`Create a scheduled refresh of the semantic model, and set individual dataset permissions to control who can see the report.`,C:`Publish an app with the report, and configure a data alert on the total sales measure to trigger emails when thresholds are exceeded.`,D:`Set up a paginated report export to email, and use workspace roles to assign region-based access.`,E:`Configure a gateway to push data refreshes, and use sensitivity labels to restrict report visibility by region.`}},answer:`A`,alert:``,explanation:`A subscription emails a snapshot of the report (or a page) on a schedule, for example every Monday morning, so the manager receives it automatically.

Row-level security (RLS) roles filter the data by the signed-in user, so the same report shows each user only the rows for their region.`,incorrects_explanation:`• B: Scheduled refresh only updates the data; semantic model permissions grant or deny access but do not filter rows by region.
• C: Data alerts fire when a threshold is crossed, not on a weekly schedule, and an app does not filter data by region.
• D: Workspace roles control what users can do with workspace items, not which rows of data they see.
• E: Gateways provide connectivity to on-premises data, and sensitivity labels classify and protect content; neither filters data by region.`,referencies:`Microsoft Learn – Email subscriptions for reports and dashboards in the Power BI service (https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-subscribe)
Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)`},146:{question:`You are designing a dashboard in Power BI to track key performance indicators (KPIs) for a supply chain team. The team needs to monitor inventory levels across 20 different warehouses, and they want to quickly identify which warehouses are below target levels.

You are considering which visualization and interaction technique would provide the best user experience. Which combination of approaches will most effectively support this dashboard's requirements?`,options:{type:`multiple`,answers:{A:`Use card visuals for each warehouse showing current inventory, apply conditional formatting to highlight those below target, and add a slicer for warehouse selection to enable drilldown analysis.`,B:`Use a single table visual displaying all 20 warehouses with custom column-level conditional formatting to highlight below-target rows, and apply a sort on the target variance column.`,C:`Create 20 separate single-value gauge visuals, one for each warehouse, and stack them vertically on the page to show all at once.`,D:`Use a matrix visual with warehouses as rows and metrics as columns, then configure drillthrough to detailed inventory transactions for each warehouse.`,E:`Create a clustered bar chart with warehouse names on the Y-axis, current inventory and target inventory on the X-axis, and use a slicer to filter by inventory category.`}},answer:[`A`,`B`,`E`],alert:`Design question with a subjective component: the original answer (A, B, E) is kept, although option D (matrix) could also be acceptable in another context.`,explanation:`Effective KPI dashboards balance information density with clarity and let users spot exceptions quickly.

• Card visuals with conditional formatting give at-a-glance status and highlight exceptions with colour; a slicer allows focused analysis of a single warehouse.
• A table visual with conditional formatting on the variance column supports detailed comparison across all warehouses, and sorting surfaces the priority items first.
• A clustered bar chart compares current inventory against target side by side, making the variance obvious through bar length, and the slicer enables category-level analysis.

These three approaches are practical and scale to 20 warehouses while directly supporting the goal of identifying below-target warehouses quickly.`,incorrects_explanation:`• C: Twenty separate gauges consume a lot of space, are hard to compare with each other and do not scale well on a single page.
• D: A matrix is reasonable for comparison, but drillthrough to transaction detail targets investigation rather than quick exception identification, which is the stated requirement.`,referencies:`Microsoft Learn – Apply conditional formatting in tables and matrixes (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting)
Microsoft Learn – Tips for designing a great Power BI dashboard (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips)`},147:{question:`Your organization uses a SQL Server database containing millions of sales transactions. You are building a Power BI semantic model that will be used by 200+ analysts across the company who need to explore data interactively with sub-second response times. The database is regularly updated with new transactions throughout the day.

However, you notice that full imports would consume significant Premium capacity resources and refresh times would be lengthy.

Which combination of storage mode and refresh strategy would best balance performance, capacity usage, and data freshness for this scenario?`,options:{type:`single`,answers:{A:`Use DirectQuery mode with scheduled refresh every 4 hours to ensure capacity efficiency and real-time insights.`,B:`Use Import mode with incremental refresh, loading only new transactions since the last refresh to minimize capacity usage while maintaining optimal query performance.`,C:`Use Direct Lake mode to automatically load the data and provide near-real-time performance without manual configuration.`,D:`Use DirectQuery mode exclusively to guarantee that all analysts always query the source database directly without any caching.`}},answer:`B`,alert:``,explanation:`Incremental refresh is designed for large tables that receive regular updates. The full history is stored in the in-memory columnar (VertiPaq) format, which gives the fast query performance needed by 200+ concurrent analysts, while each refresh only loads the new or changed partitions. This drastically reduces refresh time and capacity consumption compared with full imports.

Data freshness is achieved by scheduling frequent incremental refreshes (and, on Premium/Fabric capacity, a real-time DirectQuery partition can optionally be added).`,incorrects_explanation:`• A: DirectQuery does not import data, so there is no data refresh cycle to schedule; and querying millions of rows for 200+ users puts heavy load on the source and rarely achieves sub-second responses.
• C: Direct Lake requires the data to already be stored as Delta tables in OneLake (a Fabric lakehouse or warehouse). It is not an automatic option for an existing SQL Server database.
• D: Pure DirectQuery repeats the performance problem: every interaction hits the source database, which conflicts with the sub-second requirement.`,referencies:`Microsoft Learn – Incremental refresh and real-time data for semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview)
Microsoft Learn – Semantic model modes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand)`},148:{question:`You are connecting a Power BI semantic model to a large SQL Server data warehouse containing over 50 million sales transactions. The business requires real-time analysis capabilities and near-instantaneous query performance for executive dashboards that refresh multiple times per day. The data warehouse has a robust star schema with optimized indexes and partitioning.

Which storage mode should you recommend and why?`,options:{type:`single`,answers:{A:`Import mode, because it provides the fastest query performance and eliminates dependency on the source system.`,B:`DirectQuery mode, because it ensures real-time data access and reduces model size, though query performance depends on the source system's optimization.`,C:`Direct Lake mode, because it combines the speed of Import mode with the real-time benefits of DirectQuery by querying the lakehouse directly.`,D:`Dual mode, combining Import for historical data with DirectQuery for current transactions.`}},answer:`B`,alert:`Answer B is kept. The original explanation, which stated that Dual mode does not exist, has been corrected: Dual is indeed a table storage mode, but it does not perform the historical/current split that option D describes.`,explanation:`Real-time data is the critical requirement, and the source data warehouse is already optimized (star schema, indexes, partitioning) to answer queries efficiently. DirectQuery sends every query to the source, so results are always current without waiting for a scheduled refresh, and the model stays small. The trade-off, correctly stated in the option, is that query performance depends on how well the source is tuned.

Import mode is faster at query time, but it cannot deliver real-time data: the data is only as fresh as the last refresh.`,incorrects_explanation:`• A: Import gives the fastest queries, but data is only as current as the last refresh, so it does not meet the real-time requirement.
• C: Direct Lake works only over Delta tables in Microsoft Fabric OneLake (lakehouse or warehouse), not over an existing SQL Server data warehouse.
• D: Dual is a real table storage mode, but it is a per-table setting (typically for dimension tables in composite models) that lets a table act as Import or DirectQuery depending on the query. It does not split historical and current data; that pattern is a hybrid table (incremental refresh with a real-time DirectQuery partition).`,referencies:`Microsoft Learn – DirectQuery in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about)
Microsoft Learn – Manage storage mode in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode)
Microsoft Learn – Direct Lake overview (https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview)`},149:{question:`While profiling a new customer dataset in Power Query, you notice that the CustomerID column contains approximately 8% null values scattered throughout, and the Email column has mixed case formatting (some uppercase, some lowercase, some mixed). The dataset will be used in a dimension table that must support one-to-many relationships with fact tables.

What are the appropriate actions to address these data quality issues?`,options:{type:`single`,answers:{A:`Remove all rows with null CustomerID values and apply the Text.Upper() function to standardize the Email column to uppercase.`,B:`Replace null CustomerID values with a default ID like 0 or -1, and use the Format Cells dialog to change Email case formatting.`,C:`Leave the null values as-is since they represent missing data and should be preserved, and apply Text.Proper() to Email for title case.`,D:`Create a custom function to interpolate missing CustomerID values based on adjacent rows and convert Email to lowercase for consistency.`}},answer:`A`,alert:``,explanation:`CustomerID will be the key on the one side of relationships, so it must contain unique, non-null values. Rows without a key cannot be reliably related to fact rows and should be removed (or investigated at the source).

For the Email column, any consistent case transformation done with a Power Query text function (Text.Upper, Text.Lower) standardizes the values and prevents duplicates that differ only by case. Option A is the only option that combines both correct actions.`,incorrects_explanation:`• B: Format Cells is an Excel feature and does not exist in Power Query; assigning the same default ID to many rows would also create duplicate keys on the one side.
• C: Null keys cannot be kept in a dimension used on the one side of a relationship, and title case is not a sensible standard for email addresses.
• D: Interpolating key values from adjacent rows invents false customer identities.`,referencies:`Microsoft Learn – Text.Upper (https://learn.microsoft.com/en-us/powerquery-m/text-upper)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},150:{question:`You have created a fact table and dimension tables in your Power BI model with the following relationships:

• Date (dimension) one-to-many Sales (fact)
• Product (dimension) one-to-many Sales (fact)
• Customer (dimension) one-to-many Sales (fact)

You notice that when you filter by a specific Customer, the visuals show the correct filtered sales, but the Product dimension slicer seems unresponsive to the Customer filter.

Which relationship configuration is most likely causing this issue?`,options:{type:`single`,answers:{A:`The Product-to-Sales relationship has cross-filter direction set to 'Single' instead of 'Both'.`,B:`The Customer-to-Sales relationship is active, but the Product-to-Sales relationship is set to inactive, breaking the filter propagation.`,C:`The relationships have different cardinality settings; one is one-to-one while the other is one-to-many.`,D:`The Date dimension is missing a relationship to the Sales fact table, interrupting the filter chain.`}},answer:`A`,alert:`The original gave B (inactive Product–Sales relationship). The symptom described (the Product slicer is not filtered by the customer) is the normal behavior of a relationship with Single filter direction: the filter does not go up from Sales to Product. Therefore the correct answer is A.`,explanation:`In a star schema, a filter on Customer flows from Customer to Sales (one side to many side), which is why the sales visuals are filtered correctly. For the Product slicer to show only the products bought by that customer, the filter must continue from Sales back up to Product, i.e. from the many side to the one side. With the default single cross-filter direction, filters never propagate in that direction, so the Product slicer keeps listing all products.

Setting the Product–Sales relationship to Both (or, preferably, adding a visual-level filter on the slicer such as a non-blank sales measure) makes the slicer respond to the Customer filter.`,incorrects_explanation:`• B: If the Product–Sales relationship were inactive, selecting a product would not filter the sales visuals either; nothing in the scenario indicates that. The 'only one active relationship' rule applies to multiple relationships between the same pair of tables, not to different dimensions.
• C: Cardinality differences do not explain this symptom; all three relationships are described as one-to-many.
• D: The Date relationship is unrelated to how a Customer filter reaches the Product table.`,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Bi-directional relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering)`},151:{question:`You are designing a time intelligence measure to analyze year-to-date sales performance. You need to create a measure that automatically calculates the sum of sales from January 1 to the current date in the selected year, and this measure must work correctly regardless of which date slicer value the user selects.

Which DAX pattern is most appropriate to implement this requirement?`,options:{type:`single`,answers:{A:`Use CALCULATE with DATESBETWEEN and hardcoded date ranges for each month.`,B:`Use CALCULATE with the DATESYTD function to automatically establish the year-to-date boundary based on the date context.`,C:`Use SUMIFS with a direct date column filter to achieve the same result.`,D:`Create a calculated column that flags each row as within or outside the YTD range, then sum rows marked as within range.`}},answer:`B`,alert:``,explanation:`DATESYTD is a time intelligence function that returns the dates from the start of the year up to the last date in the current filter context. Used as a filter in CALCULATE, it adapts automatically to whatever date the user selects:

Sales YTD =
CALCULATE (
    SUM ( Sales[SalesAmount] ),
    DATESYTD ( 'Date'[Date] )
)

TOTALYTD is an equivalent shorthand for the same pattern.`,incorrects_explanation:`• A: Hardcoded date ranges do not adapt to the user's selection and require maintenance.
• C: SUMIFS is an Excel function; it does not exist in DAX.
• D: Calculated columns are computed at refresh time and do not respond to slicer selections, so the flag would not follow the selected date.`,referencies:`Microsoft Learn – DATESYTD function (DAX) (https://learn.microsoft.com/en-us/dax/datesytd-function-dax)
Microsoft Learn – TOTALYTD function (DAX) (https://learn.microsoft.com/en-us/dax/totalytd-function-dax)`},152:{question:`You create the following step by using Power Query Editor.

= Table.ReplaceValue(SalesLTAddress, "1318", "1319", Replacer.ReplaceText,
{"AddressLine1"})

A row has a value of 21318 Lasalle Street in the AddressLine1 column. What will the value be when the step is applied?`,options:{type:`single`,answers:{A:`1318`,B:`1319`,C:`21318 Lasalle Street`,D:`21319 Lasalle Street`}},answer:`D`,alert:``,explanation:`The replacer argument determines how matching works. Replacer.ReplaceText performs a substring search and replace inside the text; it does not require the whole cell to match oldValue (that is what Replacer.ReplaceValue does).

The substring "1318" is found inside "21318 Lasalle Street" and replaced with "1319", giving "21319 Lasalle Street".`,incorrects_explanation:`• A: 1318 is the old value being searched for, not the result.
• B: Only the matching substring is replaced, not the entire cell content.
• C: This would be the result with Replacer.ReplaceValue (whole-value match); with Replacer.ReplaceText the substring is found and replaced.`,referencies:`Microsoft Learn – Table.ReplaceValue (https://learn.microsoft.com/en-us/powerquery-m/table-replacevalue)
Microsoft Learn – Replacer.ReplaceText (https://learn.microsoft.com/en-us/powerquery-m/replacer-replacetext)`},153:{question:`You need to create a visualization to meet the reporting requirements of the sales managers.

How should you create the visualization? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"Visualization type":{1:`Card`,2:`Donut chart`,3:`Gauge`,4:`Key influencers`,5:`KPI`},Indicator:{1:`Date[month]`,2:`Sales[sales_amount]`,3:`Sales[sales_id]`,4:`Targets[sales_target]`,5:`Weekly_Returns[total_returns]`},"Trend axis":{1:`Date[month]`,2:`Sales[sales_amount]`,3:`Sales[sales_id]`,4:`Targets[sales_target]`,5:`Weekly_Returns[total_returns]`},"Target goals":{1:`Date[month]`,2:`Sales[sales_amount]`,3:`Sales[sales_id]`,4:`Targets[sales_target]`,5:`Weekly_Returns[total_returns]`}}},answer:{"Visualization type":`5`,Indicator:`2`,"Trend axis":`1`,"Target goals":`4`},alert:``,explanation:`The case study states that sales managers require a visual to analyze sales performance versus sales targets. The KPI visual is designed exactly for showing a value against a target, with a trend over time.

• Indicator: the measured value, Sales[sales_amount].
• Trend axis: a time field, Date[month], which draws the trend in the background of the KPI.
• Target goals: Targets[sales_target], the value the indicator is compared against.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create key performance indicator (KPI) visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-kpi)`},154:{question:`You have a sales system that contains the tables shown in the following table.

image/PL-300/PL-300-options-154.png

The Date table is marked as a date table. DateID is the date data type. You need to create an annual sales growth percentage measure.

Which DAX expression should you use?`,options:{type:`single`,answers:{A:`SUM(Sales[sales_amount]) - CALCULATE(SUM(Sales[sales_amount]), SAMEPERIODLASTYEAR('Date'[DateID]))`,B:`(SUM('Sales'[sales_amount]) - CALCULATE(SUM('Sales'[sales_amount]), SAMEPERIODLASTYEAR('Date'[DateID]))) / CALCULATE(SUM('Sales'[sales_amount]), SAMEPERIODLASTYEAR('Date'[DateID]))`,C:`CALCULATE(SUM(Sales[sales_amount]), DATESYTD('Date'[DateID]))`,D:`CALCULATE(SUM(Sales[sales_amount]), SAMEPERIODLASTYEAR('Date'[DateID]))`}},answer:`B`,alert:``,explanation:`Growth percentage = (current period sales − prior year sales) / prior year sales. Option B implements exactly this formula:

(
    SUM ( 'Sales'[sales_amount] )
        - CALCULATE ( SUM ( 'Sales'[sales_amount] ), SAMEPERIODLASTYEAR ( 'Date'[DateID]
) )
)
    / CALCULATE ( SUM ( 'Sales'[sales_amount] ), SAMEPERIODLASTYEAR ( 'Date'[DateID] ) )

In practice, using DIVIDE instead of / is recommended to handle a zero or blank prior-year value safely.`,incorrects_explanation:`• A: Returns the absolute difference versus last year, not a percentage.
• C: Returns year-to-date sales; it does not compare with the previous year.
• D: Returns only the prior-year sales, which is one component of the growth calculation.`,referencies:`Microsoft Learn – SAMEPERIODLASTYEAR function (DAX) (https://learn.microsoft.com/en-us/dax/sameperiodlastyear-function-dax)
Microsoft Learn – DIVIDE function (DAX) (https://learn.microsoft.com/en-us/dax/divide-function-dax)`},155:{question:`You have a Microsoft Power BI workspace. You need to grant the user capabilities shown in the following table.

image/PL-300/PL-300-options-155-1.png

The solution must use the principle of least privilege. Which user role should you assign to each user?

To answer, drag the appropriate roles to the correct users. Each role may be used once, more than once, or not at all.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-155-2.png`,answers:{1:`Admin`,2:`Contributor`,3:`Member`,4:`Viewer`}},answer:{User1:`3`,User2:`2`},alert:``,explanation:`Member is the lowest workspace role that can publish, unpublish and change permissions for the workspace app. Contributors can create and edit content, but cannot publish the app (at most they can update it if an admin delegates that permission).

Contributor can publish reports to the workspace and create, edit and delete content such as reports and dashboards. Member would grant more than User2 needs, and Viewer cannot modify content.`,incorrects_explanation:``,referencies:`Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},156:{question:`You are creating a visual to show the ranking of product categories by sales revenue. Your company's security policy states that you cannot send data outside of your Microsoft Power BI tenant.

Which approach provides the widest variety of visuals while adhering to the security policy?`,options:{type:`single`,answers:{A:`Use default visuals or custom visuals uploaded from a .pbiviz file.`,B:`Use only default visuals.`,C:`Use default or any custom visuals from the marketplace.`,D:`Use default or certified custom visuals.`}},answer:`D`,alert:``,explanation:`Certified Power BI visuals are AppSource visuals that passed Microsoft's code review. A certification requirement is that the visual does not access external services or resources (no outbound HTTP/S or WebSocket requests), so data stays inside Power BI. Combining default visuals with certified custom visuals therefore gives the widest choice while respecting the policy.`,incorrects_explanation:`• A: A .pbiviz file can contain any non-certified visual, including one that sends data to external services.
• B: Secure, but it offers the most limited selection, so it is not the widest variety.
• C: Non-certified marketplace visuals are not guaranteed to avoid external calls, so they may violate the policy.`,referencies:`Microsoft Learn – Certified Power BI visuals (https://learn.microsoft.com/en-us/power-bi/developer/visuals/power-bi-custom-visuals-certified)
Microsoft Learn – Power BI visuals overview (https://learn.microsoft.com/en-us/power-bi/developer/visuals/power-bi-visuals-concept)`},157:{question:`You have multiple dashboards. You need to ensure that when users browse the available dashboards from powerbi.com, they can see which dashboards contain Personally Identifiable Information (PII). The solution must minimize configuration effort and impact on the dashboard design.

What should you use?`,options:{type:`single`,answers:{A:`Active Directory groups`,B:`tiles`,C:`data classifications`,D:`comments`}},answer:`C`,alert:``,explanation:`Dashboard data classification lets an administrator define classification tags (for example, PII) once in the tenant settings. Dashboard owners then apply a tag to each dashboard, and the tag is displayed next to the dashboard name when users browse content. It requires minimal configuration and does not change the dashboard design.

Note: dashboard data classification is a legacy feature; in current tenants Microsoft Purview Information Protection sensitivity labels play this role.`,incorrects_explanation:`• A: Groups manage access permissions; they do not label content.
• B: Adding a tile to each dashboard changes every dashboard's design and requires manual work.
• D: Comments are for collaboration and are not visible when browsing the list of dashboards.`,referencies:`Microsoft Learn – Sensitivity labels in Power BI (https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-security-sensitivity-label-overview)`},158:{question:`You have a Microsoft SharePoint Online site that contains several document libraries. One of the document libraries contains manufacturing reports saved as Microsoft Excel files. All the manufacturing reports have the same data structure.

You need to load only the manufacturing reports to a table for analysis. What should you do in Microsoft Power BI Desktop?`,options:{type:`single`,answers:{A:`Get data from a SharePoint Online folder, enter the site URL, and then select Combine & Load.`,B:`Get data from a SharePoint Online list and enter the site URL. Edit the query and filter by the path to the manufacturing reports library.`,C:`Get data from a SharePoint Online folder and enter the site URL. Edit the query and filter by the path to the manufacturing reports library.`,D:`Get data from a SharePoint Online list, enter the site URL, and then select Combine & Load.`}},answer:`C`,alert:``,explanation:`The SharePoint folder connector takes the site URL and returns the files from all document libraries on the site. To keep only the manufacturing reports, open the query in Power Query Editor (Transform Data), filter the Folder Path column to the manufacturing reports library, and then combine the files.`,incorrects_explanation:`• A: Combine & Load immediately would try to combine the files from every document library on the site, not just the manufacturing reports.
• B: The SharePoint Online list connector reads list items, not the contents of files in a document library.
• D: Wrong connector, and it skips the filter that isolates the correct library.`,referencies:`Microsoft Learn – SharePoint folder connector (https://learn.microsoft.com/en-us/power-query/connectors/sharepoint-folder)
Microsoft Learn – Combine files (binaries) in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-combine-binaries)`},159:{question:`Your company has employees in 10 states. The company recently decided to associate each state to one of the following three regions: East, West, and North.

You have a data model that contains employee information by state. The model does NOT include region information. You have a report that shows the employees by state.

You need to view the employees by region as quickly as possible. What should you do?`,options:{type:`single`,answers:{A:`Create a new aggregation that summarizes by employee.`,B:`Create a new group on the state column and set the Group type to List.`,C:`Create a new group on the state column and set the Group type to Bin.`,D:`Create a new aggregation that summarizes by state.`}},answer:`B`,alert:``,explanation:`A list group lets you select several values of a categorical column (the states) and assign them to a named group (East, West, North). Power BI creates a new group column that can be used in visuals immediately, without changing the source or Power Query.`,incorrects_explanation:`• A: Aggregations summarize numeric data; they do not create new categories such as regions.
• C: Bin groups split numeric or date values into equal-size ranges; they cannot group text values like state names.
• D: An aggregation by state still does not map states to regions.`,referencies:`Microsoft Learn – Use grouping and binning in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-grouping-and-binning)`},160:{question:`You have a query that returns the data shown in the following exhibit.

image/PL-300/PL-300-options-160-1.png

You need to configure the query to display the data as shown in the following exhibit.

image/PL-300/PL-300-options-160-2.png

Which step should you use in the query?`,options:{type:`single`,answers:{A:`= Table.ExpandListColumn(Table.TransformColumns(Source, {{"classes", Splitter.SplitTextByDelimiter(",", QuoteStyle.None), let itemType = (type nullable text) meta [Serialized.Text = true] in itemType}}), "classes")`,B:`= Table.Unpivot(Source, {"classes"}, "Attribute", "Value")`,C:`= Table.SplitColumn(Source, "classes", Splitter.SplitTextByDelimiter(",", QuoteStyle.None), {"classes.1"})`,D:`= Table.SplitColumn(Source, "classes", Splitter.SplitTextByPositions({0, 10}), {"classes.1"})`}},answer:`A`,alert:``,explanation:`The goal is to turn a column of comma-separated values into one row per value. This is the Split Column by Delimiter > Split into Rows transformation, which Power Query generates as two nested steps:

= Table.ExpandListColumn(
    Table.TransformColumns(
        Source,
        {{"classes", Splitter.SplitTextByDelimiter(",", QuoteStyle.None),
          let itemType = (type nullable text) meta [Serialized.Text = true] in
itemType}}
    ),
    "classes"
)

• Table.TransformColumns with Splitter.SplitTextByDelimiter converts each text value into a list.
• Table.ExpandListColumn expands each list so every item gets its own row, repeating the student value.`,incorrects_explanation:`• B: Table.Unpivot turns columns into attribute/value rows; it does not parse delimited text inside a cell.
• C: Table.SplitColumn splits the text into new columns, not new rows.
• D: Splits by character positions into new columns, which neither respects the delimiter nor creates rows.`,referencies:`Microsoft Learn – Split columns by delimiter (https://learn.microsoft.com/en-us/power-query/split-columns-delimiter)
Microsoft Learn – Table.ExpandListColumn (https://learn.microsoft.com/en-us/powerquery-m/table-expandlistcolumn)`},161:{question:`You are modeling data in a table named SalesDetail by using Microsoft Power BI. You need to provide end users with access to the summary statistics about the SalesDetail data. The users require insights on the completeness of the data and the value distributions.

Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-161.png`,answers:{1:`Specify the following query, then close and apply: = Table.Distinct(#"SalesDetail")`,2:`Create a visual for the query table.`,3:`Create a parameter that uses a query for the suggested values.`,4:`Create a query that uses Common Data Service as a data source.`,5:`Specify the following query, then close and apply: = Table.Profile(#"SalesDetail")`,6:`Create a blank query as a data source.`}},answer:[`6`,`5`,`2`],alert:``,explanation:`Table.Profile returns one row per column of the input table with statistics such as Min, Max, Average, StandardDeviation, Count, NullCount and DistinctCount, which covers both completeness (null counts) and value distribution.

Start with a blank query, enter the formula below, then Close & Apply so the profile becomes a table in the model. Finally, build a visual (for example a table) on that query so end users can see the statistics in the report.

= Table.Profile(#"SalesDetail")`,incorrects_explanation:``,referencies:`Microsoft Learn – Table.Profile (https://learn.microsoft.com/en-us/powerquery-m/table-profile)`},162:{question:`You have a custom connector that returns ID, From, To, Subject, Body, and Has Attachments for every email sent during the past year. More than 10 million records are returned.

You build a report analyzing the internal networks of employees based on whom they send emails to. You need to prevent report recipients from reading the analyzed emails. The solution must minimize the model size.

What should you do?`,options:{type:`single`,answers:{A:`Implement row-level security (RLS) so that the report recipients can only see results based on the emails they sent.`,B:`Remove the Subject and Body columns during the import.`,C:`From Model view, set the Subject and Body columns to Hidden.`}},answer:`B`,alert:``,explanation:`The network analysis only needs From and To. Removing Subject and Body in Power Query means the email content never reaches the model, so recipients cannot read it, and removing these high-cardinality text columns greatly reduces the model size for 10+ million rows.`,incorrects_explanation:`• A: RLS filters rows, not columns; users would still read the Subject and Body of the rows they can see, and the model size is unchanged.
• C: Hiding columns is not a security feature (the data is still accessible, e.g. via Analyze in Excel) and does not reduce model size.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},163:{question:`You open a query in Power Query Editor. You need to identify the percentage of empty values in each column as quickly as possible.

Which Data Preview option should you select?`,options:{type:`single`,answers:{A:`Show whitespace`,B:`Column profile`,C:`Column distribution`,D:`Column quality`}},answer:`D`,alert:``,explanation:`Column quality (View tab) shows under every column header the percentage of Valid, Error and Empty values, so you can see the empty percentage for all columns at once.`,incorrects_explanation:`• A: Show whitespace only makes spaces and line feeds visible in the cells; it gives no statistics.
• B: Column profile gives detailed statistics, but only for the single selected column.
• C: Column distribution shows the distinct and unique value counts, not the percentage of empty values.`,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},164:{question:`You are creating a Microsoft Power BI data model that has the tables shown in the following table.

image/PL-300/PL-300-options-164-1.png

The Products table is related to the ProductCategory table through the ProductCategoryID column. You need to ensure that you can analyze sales by product category.

How should you configure the relationships from Products to ProductCategory? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-164-2.png`,answers:{Cardinality:{1:`One-to-many`,2:`One-to-one`,3:`Many-to-many`},"Cross-filter direction":{1:`Single`,2:`Both`}}},answer:{Cardinality:`1`,"Cross-filter direction":`1`},alert:``,explanation:`Each category contains many products, but each product belongs to exactly one category, so ProductCategory is the one side and Products is the many side of a one-to-many relationship.

A Single cross-filter direction is enough: a filter on ProductCategory flows to Products, and from Products to Sales through the existing Products–Sales relationship, so sales can be analyzed by category. Both is unnecessary and can introduce ambiguity and performance cost.`,incorrects_explanation:``,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},165:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.

You have a clustered bar chart that contains a measure named Salary as the value and a field named Employee as the axis. Salary is present in the data as a numerical amount representing US dollars.

You need to create a reference line to show which employees are above the median salary.

Solution: You create a constant line and set the value to .5.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`A constant line is drawn at a fixed value; .5 would place the line at 0.5 US dollars, not at the median salary. The correct solution is to add a Median line from the Analytics pane, which calculates the median of the Salary values in the visual.`,incorrects_explanation:`• A: A constant line at 0.5 is static and unrelated to the median of the data.`,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane)`},166:{question:`You need to create a visualization that compares revenue and cost over time. Which type of visualization should you use?`,options:{type:`single`,answers:{A:`stacked area chart`,B:`donut chart`,C:`line chart`,D:`waterfall chart`}},answer:`C`,alert:``,explanation:`A line chart shows trends over a continuous time axis and can display several measures as separate lines, so revenue and cost can be compared directly period by period.`,incorrects_explanation:`• A: A stacked area chart emphasizes the cumulative total and part-to-whole composition, which makes comparing the two series harder (and adding cost to revenue is meaningless).
• B: A donut chart shows parts of a whole at a single point in time, not a time series.
• D: A waterfall chart shows how positive and negative changes build a running total, not two independent trends.`,referencies:`Microsoft Learn – Line charts in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-line-chart)
Microsoft Learn – Visualization types in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a)`},167:{question:`You have a dataset named Pens that contains the following columns:

• Item
• Unit Price
• Quantity Ordered

You need to create a visualization that shows the relationship between Unit Price and Quantity Ordered. The solution must highlight orders that have a similar unit price and ordered quantity.

Which type of visualization and which feature should you use? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-167.png`,answers:{Visualization:{1:`A column chart of Quantity Ordered and Unit Price by year`,2:`A line chart of Quantity Ordered and Unit Price by item`,3:`A scatter plot of Quantity Ordered and Unit Price by item`},Feature:{1:`Automatically find clusters`,2:`Explain the decrease`,3:`Find where the distribution is different`}}},answer:{Visualization:`3`,Feature:`1`},alert:``,explanation:`A scatter chart is the standard visual for the relationship between two numeric variables: each item is plotted at the intersection of its Unit Price and Quantity Ordered.

The Automatically find clusters feature groups data points that are close to each other on the scatter chart, which highlights orders with similar unit price and quantity. Explain the decrease and Find where the distribution is different are analysis features for other scenarios (changes in a value, distribution differences).`,incorrects_explanation:``,referencies:`Microsoft Learn – Scatter, bubble, and dot plot charts in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-scatter)
Microsoft Learn – Automatically find clusters in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-clustering)`},168:{question:`You publish a Microsoft Power BI dataset to powerbi.com. The dataset appends data from an on-premises Oracle database and an Azure SQL database by using one query.

You have admin access to the workspace and permission to use an existing On-premises data gateway for which the Oracle data source is already configured.

You need to ensure that the data is updated every morning. The solution must minimize configuration effort.

Which two actions should you perform when you configure scheduled refresh? Each correct answer presents part of the solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Configure the dataset to use the existing On-premises data gateway.`,B:`Deploy an On-premises data gateway in personal mode.`,C:`Set the refresh frequency to Daily.`,D:`Configure the dataset to use the personal gateway.`}},answer:[`A`,`C`],alert:``,explanation:`The Oracle source is on-premises, so the dataset must be mapped to a gateway; an enterprise (standard mode) gateway with the Oracle data source already exists, so reusing it requires the least effort. Because the query merges on-premises and cloud data, the Azure SQL source is also refreshed through that gateway (by adding it as a gateway data source or allowing cloud sources to refresh through the gateway).

Then turn on scheduled refresh, set the frequency to Daily and choose a morning time.`,incorrects_explanation:`• B: Deploying a new personal gateway adds work and is unnecessary because a standard gateway is already available.
• D: A personal-mode gateway is tied to one user and is not the right choice when a shared standard gateway is already configured.`,referencies:`Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh)
Microsoft Learn – Merge or append on-premises and cloud data sources (https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-mashup-on-premises-cloud)`},169:{question:`You need to provide a user with the ability to add members to a workspace. The solution must use the principle of least privilege.

Which role should you assign to the user?`,options:{type:`single`,answers:{A:`Viewer`,B:`Contributor`,C:`Member`,D:`Admin`}},answer:`C`,alert:``,explanation:`Members can add other users to the workspace as Member, Contributor or Viewer. Only Admins can update or delete the workspace and add or remove Admins, so Member is the least-privileged role that can add members.`,incorrects_explanation:`• A: Viewers can only view and interact with content.
• B: Contributors can create and edit content but cannot manage workspace access.
• D: Admin can add members but grants more permissions than needed.`,referencies:`Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},170:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution.

You are modeling data by using Microsoft Power BI. Part of the data model is a large Microsoft SQL Server table named Order that has more than 100 million records.

During the development process, you need to import a sample of the data from the Order table.

Solution: You add a WHERE clause to the SQL statement.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`When connecting to SQL Server you can provide a native SQL statement in the connector's advanced options. Adding a WHERE clause (for example, restricting to a recent date range) filters the rows at the source, so only a subset of the 100+ million rows is transferred and imported. That subset is the development sample.`,incorrects_explanation:`• B: Filtering with a WHERE clause at the source is a valid and efficient way to import only part of the table.`,referencies:`Microsoft Learn – SQL Server connector (https://learn.microsoft.com/en-us/power-query/connectors/sql-server)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},171:{question:`Your company plans to completely separate development and production assets such as datasets, reports, and dashboards in Microsoft Power BI.

You need to recommend an application lifecycle strategy. The solution must minimize access to production assets and prevent end users from viewing the development assets.

What should you recommend?`,options:{type:`single`,answers:{A:`Create production reports in a separate workspace that uses a shared dataset from the development workspace. Grant the end users access to the production workspace.`,B:`Create one workspace for development. From the new workspace, publish an app for production.`,C:`Create a workspace for development and a workspace for production. From the production workspace, publish an app.`,D:`In one workspace, create separate copies of the assets and append DEV to the names of the copied assets. Grant the end users access to the workspace.`}},answer:`C`,alert:``,explanation:`Separate workspaces per lifecycle stage completely isolate development content from production content (this is also how deployment pipelines work). Publishing an app from the production workspace gives end users access only to the app's curated content, without granting them workspace access, which minimizes access to production assets and keeps development assets invisible to them.`,incorrects_explanation:`• A: Production reports would depend on a dataset in the development workspace, so the assets are not completely separated, and end users get direct workspace access.
• B: Development and production content would live in the same workspace, so there is no real separation.
• D: End users would have access to the workspace that contains the development assets.`,referencies:`Microsoft Learn – Overview of Fabric deployment pipelines (https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines)
Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps)`},172:{question:`You are building a financial report by using Power BI. You have a table named financials that contains a column named Date and a column named Sales.

You need to create a measure that calculates the relative change in sales as compared to the previous quarter. How should you complete the measure? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.

Sales QoQ% =
IF (
    ISFILTERED('financials'[Date]),
    ERROR("Uh oh."),
    VAR PREV_QUARTER =
        [Box 1] (
            SUM('financials'[Sales]),
            [Box 2] ('financials'[Date].[Date], -1, QUARTER)
        )
    RETURN
        [Box 3] (SUM('financials'[Sales]) - PREV_QUARTER, PREV_QUARTER)
)`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-172.png`,answers:{"Box 1":{1:`CALCULATE`,2:`CALCULATETABLE`,3:`DATEADD`,4:`DIVIDE`,5:`FILTER`,6:`FIND`},"Box 2":{1:`CALCULATE`,2:`CALCULATETABLE`,3:`DATEADD`,4:`DIVIDE`,5:`FILTER`,6:`FIND`},"Box 3":{1:`CALCULATE`,2:`CALCULATETABLE`,3:`DATEADD`,4:`DIVIDE`,5:`FILTER`,6:`FIND`}}},answer:{"Box 1":`1`,"Box 2":`3`,"Box 3":`4`},alert:``,explanation:`The completed measure:

Sales QoQ% =
IF (
    ISFILTERED ( 'financials'[Date] ),
    ERROR ( "Uh oh." ),
    VAR PREV_QUARTER =
        CALCULATE (
            SUM ( 'financials'[Sales] ),
            DATEADD ( 'financials'[Date].[Date], -1, QUARTER )
        )
    RETURN
        DIVIDE ( SUM ( 'financials'[Sales] ) - PREV_QUARTER, PREV_QUARTER )
)

• CALCULATE evaluates the sales sum in a modified filter context.
• DATEADD(..., -1, QUARTER) shifts the dates in context back one quarter, giving previous-quarter sales.
• DIVIDE computes (current − previous) / previous and safely returns BLANK when the previous quarter is zero or blank.`,incorrects_explanation:``,referencies:`Microsoft Learn – DATEADD function (DAX) (https://learn.microsoft.com/en-us/dax/dateadd-function-dax)
Microsoft Learn – DIVIDE function (DAX) (https://learn.microsoft.com/en-us/dax/divide-function-dax)
Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)`},173:{question:`In Power BI Desktop, you are creating visualizations in a report based on an imported dataset.

You need to allow Power BI users to export the summarized data used to create the visualizations but prevent the users from exporting the underlying data.

What should you do?`,options:{type:`single`,answers:{A:`From Power BI Desktop, configure the Data Load settings for the current file.`,B:`From the Power BI service, configure the dataset permissions.`,C:`From Power BI Desktop, configure the Report settings for the current file.`,D:`From Power BI Desktop, modify the data source permissions.`}},answer:`C`,alert:``,explanation:`Export behaviour is a report-level setting. In Power BI Desktop go to File > Options and settings > Options > Current file > Report settings, and in the Export data section choose to allow end users to export summarized data only. The setting is kept when the report is published.`,incorrects_explanation:`• A: Data Load settings control import behaviour (relationship detection, auto date/time, etc.), not exporting from visuals.
• B: Dataset permissions (Read, Build, Reshare) control access to the dataset, not the summarized vs. underlying export option of a report.
• D: Data source permissions manage credentials and privacy levels for the sources.`,referencies:`Microsoft Learn – Export data from visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-export-data)`},174:{question:`You have a Power BI report. The report contains visualizations that have interactions. You need to identify which visualizations take the longest to complete.

What should you use?`,options:{type:`single`,answers:{A:`SQL Server Profiler`,B:`Performance Analyzer in Power BI Desktop`,C:`Query Diagnostics in Power BI`,D:`Microsoft Edge DevTools`}},answer:`B`,alert:``,explanation:`Performance Analyzer records the duration of every visual refresh triggered by user interactions, broken down into DAX query, visual display and other time. This shows directly which visuals are the slowest.`,incorrects_explanation:`• A: SQL Server Profiler traces engine events; it does not report visual rendering time per visual in a convenient way.
• C: Query Diagnostics analyzes Power Query (data preparation/refresh) steps, not report visuals.
• D: Browser DevTools are not Power BI-specific and do not break down per-visual query and render time.`,referencies:`Microsoft Learn – Use Performance Analyzer to examine report element performance (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-performance-analyzer)`},175:{question:`Note: This question is part of a series of questions that present the same scenario. For your convenience, the scenario is repeated in each question. Each question presents a different goal and answer choices, but the text of the scenario is exactly the same in each question in this series.

Start of repeated scenario.

You have a Microsoft SQL Server database that has the tables shown in the Database Diagram exhibit.

image/PL-300/PL-300-options-175-1.png

You plan to develop a Power BI model as shown in the Power BI Model exhibit.

image/PL-300/PL-300-options-175-2.png

You plan to use Power BI to import data from 2013 to 2015. Product Subcategory[Subcategory] contains NULL values.

End of repeated scenario.

You implement the Power BI model. You need to add a new column to the Product Subcategory table that uses the following formula.

= if [Subcategory] = null then "NA" else [Subcategory]

Which command should you use in Query Editor?`,options:{type:`single`,answers:{A:`Column From Examples`,B:`Custom Column`,C:`Invoke Custom Function`,D:`Conditional Column`}},answer:`D`,alert:``,explanation:`The new column is a simple if-then-else rule: when Subcategory is null return "NA", otherwise return the Subcategory value. The Conditional Column command (Add Column > Conditional Column) is designed exactly for this: you define the condition (Subcategory equals null), the output ("NA") and the Else value (the Subcategory column) in a dialog, and Power Query generates this very if ... then ... else expression.`,incorrects_explanation:`• A: Column From Examples infers the logic from sample values you type; it is not the way to apply a known, explicit rule.
• B: A Custom Column with the same M expression would also work, but the expected answer is the dedicated Conditional Column command, which produces this exact if-then-else logic without writing code.
• C: Invoke Custom Function applies an existing custom function to each row; no function is involved here.`,referencies:`Microsoft Learn – Add a conditional column (https://learn.microsoft.com/en-us/power-query/add-conditional-column)
Microsoft Learn – Add a custom column (https://learn.microsoft.com/en-us/power-query/add-custom-column)
Microsoft Learn – Add a column from examples (https://learn.microsoft.com/en-us/power-query/column-from-example)`},176:{question:`Note: This question is part of a series of questions that use the same scenario. For your convenience, the scenario is repeated in each question. Each question presents a different goal and answer choices, but the text of the scenario is the same in each question in this series.

You have a Microsoft SQL Server database that contains the following tables.

image/PL-300/PL-300-options-176.png

The following columns contain date information:

• Date[Month] in the mmyyyy format
• Date[Date_ID] in the ddmmyyyy format
• Date[Date_name] in the mm/dd/yyyy format
• Monthly_returns[Month_ID] in the mmyyyy format

The Order table contains more than one million rows. The Store table has a relationship to the Monthly_returns table on the Store_ID column. This is the only relationship between the tables.

You plan to use Power BI Desktop to create an analytics solution for the data.

You need to create a relationship between the Monthly_returns table and Date[Date_ID]. What should you do before you create the relationship?`,options:{type:`single`,answers:{A:`In the Date table, create a new calculated column named Month_ID that uses the yyyydd format.`,B:`In the Monthly_returns table, create a new calculated column named Date_ID that uses the ddmmyyyy format.`,C:`To the Order table, add a calculated column that uses the RELATED(Monthly_returns[Month_ID]) DAX formula.`,D:`To the Date table, add a calculated column that uses the RELATED(Monthly_returns[Month_ID]) DAX formula.`}},answer:`B`,alert:``,explanation:`A relationship needs a column on each side that holds matching values. Monthly_returns[Month_ID] is at month grain (mmyyyy) while Date[Date_ID] is at day grain (ddmmyyyy), so the values never match.

Creating a calculated column in Monthly_returns that converts each month into a ddmmyyyy value (for example, the first day of the month: "01" & Month_ID) gives Monthly_returns a key in the same format as Date[Date_ID], so a many-to-one relationship to the Date table can be created.`,incorrects_explanation:`• A: A new column in the Date table in yyyydd format matches neither Month_ID (mmyyyy) nor gives Monthly_returns a compatible key.
• C: RELATED only works over an existing relationship (from the many side to the one side); it cannot be used to create one, and Order has no relationship to Monthly_returns.
• D: RELATED requires an existing relationship, which is exactly what is missing.`,referencies:`Microsoft Learn – Create and manage relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-create-and-manage-relationships)
Microsoft Learn – Tutorial: Create calculated columns in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-tutorial-create-calculated-columns)`},177:{question:`Note: This question is part of a series of questions that use the same scenario. For your convenience, the scenario is repeated in each question. Each question presents a different goal and answer choices, but the text of the scenario is the same in each question in this series.

You have a Microsoft SQL Server database that contains the following tables.

image/PL-300/PL-300-options-177.png

The following columns contain date information:

• Date[Month] in the mmyyyy format
• Date[Date_ID] in the ddmmyyyy format
• Date[Date_name] in the mm/dd/yyyy format
• Monthly_returns[Month_ID] in the mmyyyy format

The Order table contains more than one million rows. The Store table has a relationship to the Monthly_returns table on the Store_ID column. This is the only relationship between the tables.

You plan to use Power BI Desktop to create an analytics solution for the data.

You need to create a relationship between the Order table and the Store table on the Store_ID column. What should you do before you create the relationship?`,options:{type:`single`,answers:{A:`In the Order table query, use the Table.TransformRows function.`,B:`In the Store table query, use the Table.TransformRows function.`,C:`In the Store table query, use the Table.TransformColumnTypes function.`,D:`In the Order table query, use the Table.TransformColumnTypes function.`}},answer:`C`,alert:`In the exhibit, Order.Store_ID and Store.Store_ID are both already Integer (only Monthly_returns.Store_ID is Varchar), so technically no type change would be needed. Answer C (TransformColumnTypes on the Store table) is kept because it is the official answer and the only reasonable option, but the question is ambiguous.`,explanation:`Columns used in a relationship must have the same data type. Table.TransformColumnTypes is the Power Query function that changes column data types (it is what the Data Type / Changed Type step generates); Table.TransformRows transforms rows into a list and is not used to set column types.

The expected answer is to fix the key type on the dimension (one) side, the Store table, so that Store_ID matches the type used in the Order (many) side before creating the one-to-many relationship.`,incorrects_explanation:`• A: Table.TransformRows applies a function to each row and returns a list; it does not change column data types.
• B: Same as A: Table.TransformRows is not the tool to align data types.
• D: Changing the type on the Order side is the alternative; the accepted answer adjusts the Store (dimension) key instead.`,referencies:`Microsoft Learn – Table.TransformColumnTypes (https://learn.microsoft.com/en-us/powerquery-m/table-transformcolumntypes)
Microsoft Learn – Create and manage relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-create-and-manage-relationships)`},178:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have a query for a table named Sales. Sales has a column named CustomerID. The data type of CustomerID is Whole Number.

You refresh the data and find several errors. You discover that new entries in the Sales table contain nonnumeric values.

You need to ensure that nonnumeric values in the CustomerID column are set to 0.

Solution: From Query Editor, select the CustomerID column and click Remove Errors.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Remove Errors deletes the entire rows that contain an error in the selected column, so the sales records would be lost instead of having CustomerID set to 0.

To meet the goal you would use Replace Errors (Transform > Replace Values > Replace Errors) on CustomerID and enter 0 as the replacement value.`,incorrects_explanation:`• A: Remove Errors removes rows; it does not replace the error values with 0.`,referencies:`Microsoft Learn – Dealing with errors in Power Query (https://learn.microsoft.com/en-us/power-query/dealing-with-errors)
Microsoft Learn – Replace values and errors (https://learn.microsoft.com/en-us/power-query/replace-values)`},179:{question:`You have the following table named Location.

image/PL-300/PL-300-options-179-1.png

The GeoCode column represents the country where each customer is located.

You create a map visualization as shown in the exhibit.

image/PL-300/PL-300-options-179-2.png

You need to ensure that the map displays the country locations. What should you do?`,options:{type:`single`,answers:{A:`Replace the values in the GeoCode column with postal codes or zip codes.`,B:`Change the name of the GeoCode column to Country.`,C:`Change the name of the Location table to Country.`,D:`Change the Default Summarization of the GeoCode column.`,E:`Add a Geoportal column to the Location table.`,F:`Change the Data Type of the GeoCode column.`}},answer:`B`,alert:``,explanation:`The two-letter codes (CA, AR, MA, SD, PA, NC) are ambiguous: Bing interprets them as US state abbreviations, so all bubbles land in the United States. Power BI must be told that the values are countries.

Bing geocoding uses the column name (and the data category) as a hint. Renaming GeoCode to Country makes Power BI treat the values as countries (Canada, Argentina, Morocco, Sudan, Paraguay...). Setting the column's Data category to Country/Region would have the same effect, but it is not among the options.`,incorrects_explanation:`• A: Postal codes would change the level of detail away from countries.
• C: The table name is not used to categorize the column for geocoding.
• D: Default summarization controls aggregation, not geographic interpretation.
• E: There is no 'Geoportal' column type in Power BI.
• F: The data type (Text) is already correct; the problem is the geographic meaning, not the type.`,referencies:`Microsoft Learn – Tips and tricks for Power BI map visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-map-tips-and-tricks)
Microsoft Learn – Specify data categories in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-data-categorization)`},180:{question:`You have a table that contains a column named Phone. The following is a sample of the data in the Phone column.

image/PL-300/PL-300-options-180-1.png

You need to add a new column that contains the data in the format of nnn-nnn-nnnn.

How should you complete the Query Editor formula? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.

= Table.AddColumn(#"Previous Step", "Custom", each Text.[Box 1](Text.[Box 2]([Phone], 12), " ", "-"))`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-180-2.png`,answers:{"Box 1":{1:`Insert`,2:`Remove`,3:`Replace`,4:`ReplaceRange`},"Box 2":{1:`At`,2:`End`,3:`Middle`,4:`Range`}}},answer:{"Box 1":`3`,"Box 2":`2`},alert:``,explanation:`The completed formula is:

= Table.AddColumn(#"Previous Step", "Custom",
    each Text.Replace(Text.End([Phone], 12), " ", "-"))

Text.End([Phone], 12) returns the last 12 characters. For values such as 436-555-0160 this is the whole string; for 1 (11) 500 555-0122 it returns 500 555-0122.

Text.Replace(..., " ", "-") then replaces every space with a hyphen, turning 500 555-0122 into 500-555-0122 and leaving the already formatted numbers unchanged.`,incorrects_explanation:``,referencies:`Microsoft Learn – Text.Replace (https://learn.microsoft.com/en-us/powerquery-m/text-replace)
Microsoft Learn – Text.End (https://learn.microsoft.com/en-us/powerquery-m/text-end)`},181:{question:`You are creating a Power BI report to analyze consumer purchasing patterns from a table named Transactions. The Transactions table contains a numeric field named Spend.

You need to include a visual that identifies which fields have the greatest impact on Spend.

Which type of visual should you use?`,options:{type:`single`,answers:{A:`decomposition tree`,B:`Q&A`,C:`smart narrative`,D:`key influencers`}},answer:`D`,alert:``,explanation:`The key influencers AI visual analyzes a target metric (here, the numeric Spend field) and ranks the factors (fields) that most influence it, using regression for continuous targets. This is exactly "which fields have the greatest impact on Spend".`,incorrects_explanation:`• A: The decomposition tree breaks a measure down across dimensions for ad hoc/root-cause exploration; it does not rank the drivers of a metric.
• B: Q&A answers natural-language questions; it does not perform driver analysis.
• C: Smart narrative generates a text summary of the report/visuals; it does not identify influencing factors.`,referencies:`Microsoft Learn – Create key influencers visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-influencers)
Microsoft Learn – Create and view decomposition tree visuals in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-decomposition-tree)`},182:{question:`You have a PBIX file that imports several tables from an Azure SQL database. The data will be migrated to another Azure SQL database.

You need to change the connections in the PBIX file. The solution must minimize administrative effort.

What should you do?`,options:{type:`single`,answers:{A:`From Power Query Editor, modify the source of each query.`,B:`Create a PBIT file, open the file, and change the data sources when prompted.`,C:`From Power Query Editor, create new queries.`,D:`Modify the Data source settings.`}},answer:`D`,alert:``,explanation:`In Power BI Desktop, Transform data > Data source settings lists the data sources used by the file. Selecting the Azure SQL source and choosing Change Source lets you enter the new server/database once, and the change is applied to every query that uses that source.`,incorrects_explanation:`• A: Editing the Source step of each query works but is repetitive with several tables.
• B: A template prompts for parameters, not for data sources, unless parameters were built in; it adds unnecessary steps.
• C: Recreating the queries is the most effort and can break the model and visuals.`,referencies:`Microsoft Learn – Data sources in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-sources)
Microsoft Learn – Manage data source settings and permissions (https://learn.microsoft.com/en-us/power-query/data-source-settings)`},183:{question:`You have a Microsoft Excel file in a Microsoft OneDrive folder. The file must be imported to a Power BI dataset.

You need to ensure that the dataset can be refreshed in powerbi.com.

Which two connectors can you use to connect to the file? Each correct answer presents a complete solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Text/CSV`,B:`Folder`,C:`Excel Workbook`,D:`SharePoint folder`,E:`Web`}},answer:[`D`,`E`],alert:`The original gave C and D. The Excel Workbook connector in Power BI Desktop uses a local path (synchronized folder), which requires a gateway in the service; the two options that allow refresh in the cloud are SharePoint folder and Web (OneDrive URL), so the correct answer is D and E.`,explanation:`For the Power BI service to refresh the dataset without a gateway, the query must point to the file's cloud location in OneDrive, not to a local path.

Web: copy the file's OneDrive for work or school URL (Copy path in Excel, removing the ?web=1 suffix) and use the Web connector; the service refreshes it as a cloud source.

SharePoint folder: OneDrive for work or school is a SharePoint personal site, so the SharePoint folder connector pointing to the OneDrive root URL can locate the workbook and is also refreshable in the cloud.`,incorrects_explanation:`• A: Text/CSV is for text files, not Excel workbooks.
• B: The Folder connector reads a local/network path, which needs an on-premises data gateway to refresh.
• C: The Excel Workbook connector in Desktop opens the file through a local (synced) file path, so the service would need a gateway to refresh it.`,referencies:`Microsoft Learn – Use OneDrive for work or school links in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-use-onedrive-business-links)
Microsoft Learn – SharePoint folder connector (https://learn.microsoft.com/en-us/power-query/connectors/sharepoint-folder)`},184:{question:`You have two CSV files named Products and Categories.

The Products file contains the following columns: ProductID, ProductName, SupplierID, CategoryID.

The Categories file contains the following columns: CategoryID, CategoryName, CategoryDescription.

From Power BI Desktop, you import the files into Power Query Editor.

You need to create a Power BI dataset that will contain a single table named Product. The Product table will include the following columns: ProductID, ProductName, SupplierID, CategoryID, CategoryName, CategoryDescription.

How should you combine the queries, and what should you do on the Categories query? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-184.png`,answers:{"Combine the queries by performing a":{1:`Append`,2:`Merge`,3:`Transpose`},"On the Categories query":{1:`Delete the query.`,2:`Disable the query load.`,3:`Exclude the query from report refresh.`}}},answer:{"Combine the queries by performing a":`2`,"On the Categories query":`2`},alert:``,explanation:`Adding category columns to each product row is a horizontal join, which in Power Query is Merge Queries on CategoryID, followed by expanding CategoryName and CategoryDescription. Append would stack rows, and Transpose swaps rows and columns.

The Categories query is still needed as the source of the merge, so it cannot be deleted. Clearing Enable load keeps it in Power Query but prevents it from being loaded as a second table, so the dataset contains only the Product table. Excluding it from report refresh would still load the table.`,incorrects_explanation:``,referencies:`Microsoft Learn – Merge queries overview (https://learn.microsoft.com/en-us/power-query/merge-queries-overview)
Microsoft Learn – Query overview in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-query-overview)`},185:{question:`You are profiling data by using Power Query Editor. You have a table named Reports that contains a column named State. The distribution and quality data metrics for the data in State are shown in the following exhibit.

image/PL-300/PL-300-options-185-1.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-185-2.png`,answers:{"There are [answer choice] different values in State including nulls.":{1:`4`,2:`65`,3:`69`,4:`73`},"There are [answer choice] non-null values that occur only once in State.":{1:`4`,2:`65`,3:`69`,4:`73`}}},answer:{"There are [answer choice] different values in State including nulls.":`3`,"There are [answer choice] non-null values that occur only once in State.":`1`},alert:``,explanation:`The column distribution shows "69 distinct, 4 unique". In Power Query, the distinct count is the number of different values in the column, and the empty (null) value is counted as one of those values, so there are 69 different values including nulls.

Unique is the number of values that appear exactly once in the column; these are the values that occur only once, so the answer is 4. (65 and 73 are distractors.)`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},186:{question:`You have a CSV file that contains user complaints. The file contains a column named Logged. Logged contains the date and time each complaint occurred. The data in Logged is in the following format: 2018-12-31 at 08:59.

You need to be able to analyze the complaints by the logged date and use a built-in date hierarchy.

What should you do?`,options:{type:`single`,answers:{A:`Create a column by example that starts with 2018-12-31.`,B:`Create a column by example that starts with 2018-12-31 and set the data type of the new column to Date.`,C:`Apply the Parse function from the Date transformations options to the Logged column.`,D:`Add a conditional column that outputs 2018 if the Logged column starts with 2018 and set the data type of the new column to Whole Number.`}},answer:`B`,alert:`The original gave A, but a column created with Column From Examples from a text column remains of type text and does not generate a date hierarchy. The Date type must be set explicitly, so the most defensible answer is B.`,explanation:`Column From Examples can extract the date part (it generates something like Text.BeforeDelimiter([Logged], " at ")), but because the source column is text the new column is created as text. A text column does not get an auto date/time hierarchy.

Setting the data type of the new column to Date makes it a real date column, so Power BI can build the built-in date hierarchy (Year, Quarter, Month, Day).`,incorrects_explanation:`• A: Without changing the data type the extracted column stays text, so no date hierarchy is available.
• C: Date > Parse cannot interpret the text "2018-12-31 at 08:59" because of the word "at"; it returns errors.
• D: A whole number year column does not provide a date hierarchy and loses month and day.`,referencies:`Microsoft Learn – Add a column from an example in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-add-column-from-example)
Microsoft Learn – Auto date/time in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-auto-date-time)`},187:{question:`From Power BI Desktop, you publish a new dataset and report to a Power BI workspace. The dataset has a row-level security (RLS) role named HR.

You need to ensure that the HR team members have RLS applied when they view reports based on the dataset.

What should you do?`,options:{type:`single`,answers:{A:`From Power BI Desktop, change the Row-Level Security settings.`,B:`From Power BI Desktop, import a table that contains the HR team members.`,C:`From powerbi.com, add users to the HR role for the dataset.`,D:`From powerbi.com, share the dataset to the HR team members.`}},answer:`C`,alert:``,explanation:`RLS roles and their DAX filters are defined in Power BI Desktop, but role membership is assigned in the Power BI service: on the dataset, select More options > Security and add the HR users or a security group to the HR role. Only then is the role's filter applied when those users view reports.`,incorrects_explanation:`• A: Desktop defines roles and rules; it does not assign members for the published dataset.
• B: A users table is used for dynamic RLS, but users still have to be added to the role in the service.
• D: Sharing grants access (Read/Build) but does not map users to an RLS role.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Row-level security (RLS) guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance)`},188:{question:`You have a report in Power BI named report1 that is based on a shared dataset.

You need to minimize the risk of data exfiltration for report1. The solution must prevent other reports from being affected.

What should you do?`,options:{type:`single`,answers:{A:`Clear Allow recipients to share your dashboard and Allow users to build new content using the underlying datasets for the dataset.`,B:`Select the Allow end users to export both summarized and underlying data from the service or Report Server Export data option for the report.`,C:`Select the Don't allow end users to export any data from the service or Report Server Export data option for the report.`,D:`Apply row-level security (RLS) to the shared dataset.`}},answer:`C`,alert:``,explanation:`Export data is a report-level setting (File > Options and settings > Options > Current file > Report settings, or in the service report settings). Choosing "Don't allow end users to export any data" blocks exporting from report1's visuals, reducing exfiltration risk, while the shared dataset and other reports that use it are not changed.`,incorrects_explanation:`• A: Share/Build permissions are dataset-level and would affect every report and user of the shared dataset.
• B: Allowing export of summarized and underlying data increases the exfiltration risk.
• D: RLS is defined on the dataset (affecting all reports) and limits which rows users see, not whether they can export them.`,referencies:`Microsoft Learn – Export data from visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-export-data)`},189:{question:`You have the Power BI model shown in the following exhibit.

image/PL-300/PL-300-options-189.png

There are four departments in the Departments table.

You need to ensure that users can see the data of their respective department only.

What should you do?`,options:{type:`single`,answers:{A:`Create a row-level security (RLS) role for each department, and then define the membership of the role.`,B:`Create a DepartmentID parameter to filter the Departments table.`,C:`To the ConfidentialData table, add a calculated measure that uses the CURRENTGROUP DAX function.`,D:`Create a slicer that filters Departments based on DepartmentID.`}},answer:`A`,alert:``,explanation:`Restricting rows per user is row-level security. Create one role per department with a DAX filter on Departments (for example [DepartmentID] = 1); the filter propagates through the one-to-many relationship to ConfidentialData. After publishing, add each department's users to its role in the Power BI service.`,incorrects_explanation:`• B: A parameter is not a security mechanism; it filters data for everyone and can be changed by authors.
• C: CURRENTGROUP is used inside GROUPBY; it has nothing to do with user-based security.
• D: A slicer is an interactive filter that users can change or clear; it does not secure data.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Row-level security (RLS) guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance)`},190:{question:`You plan to create a Power BI dataset to analyze attendance at a school. Data will come from two separate views named View1 and View2 in an Azure SQL database.

View1 contains the columns shown in the following table.

image/PL-300/PL-300-options-190-1.png

View2 contains the columns shown in the following table.

image/PL-300/PL-300-options-190-2.png

The views can be related based on the Class ID column. Class ID is the unique identifier for the specified class, period, teacher, and school year. For example, the same class can be taught by the same teacher during two different periods, but the class will have a different class ID.

You need to design a star schema data model by using the data in both views. The solution must facilitate the following analysis:

• The count of classes that occur by period
• The count of students in attendance by period by day
• The average number of students attending a class each month

In which table should you include the Teacher First Name and Period Number fields? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"Teacher First Name":{1:`Attendance fact`,2:`Class dimension`,3:`Teacher dimension`,4:`Teacher fact`},"Period Number":{1:`Attendance fact`,2:`Class dimension`,3:`Period dimension`,4:`Period fact`}}},answer:{"Teacher First Name":`2`,"Period Number":`1`},alert:`The original placed Teacher First Name in a "Teacher dimension". Since Class ID already identifies the teacher, the teacher's name is an attribute of the class and must go in the Class dimension (an option that is also highlighted in the image of the answer area). Period Number is kept in Attendance fact; this second box is debatable (it could also go in Class dimension).`,explanation:`View1 (Attendance Date, Student ID, Period Number, Class ID) is the grain of the facts: one row per student attending a class on a day. It becomes the Attendance fact table, related to a Class dimension built from View2 on Class ID.

Teacher First Name: Class ID already identifies the teacher (each class ID is one class, period, teacher and school year), so the teacher attributes are descriptive attributes of the class and belong in the Class dimension. A separate Teacher dimension would require a TeacherID in the fact table or a snowflake, and a "Teacher fact" makes no sense.

Period Number: it is present in View1 at the fact grain, so keeping it in the Attendance fact table lets you count students in attendance by period by day and count distinct classes by period directly from the fact table.`,incorrects_explanation:``,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},191:{question:`You have a Power BI workspace named Workspace1 that contains a dataset named DS1 and a report named RPT1.

A user wants to create a report by using the data in DS1 and publish the report to another workspace.

You need to provide the user with the appropriate access. The solution must minimize the number of access permissions granted to the user.

What should you do?`,options:{type:`single`,answers:{A:`Share RPT1 with the user.`,B:`Add the user as a Viewer of Workspace1.`,C:`Add the user as a member of Workspace1.`,D:`Grant the Build permission for DS1 to the user.`}},answer:`D`,alert:``,explanation:`Build permission on a dataset lets a user create new content (reports in Desktop or the service, Analyze in Excel) based on that dataset, and the report can be published to a different workspace where the user has a contributor-or-higher role. Granting Build on DS1 alone gives exactly the access needed and nothing more in Workspace1.`,incorrects_explanation:`• A: Sharing RPT1 gives read access to the report, not permission to build new reports on DS1 (unless Build is explicitly added).
• B: The Viewer role grants read access to all workspace content but does not include Build permission.
• C: The Member role grants far more permissions than required (edit, publish, share in Workspace1).`,referencies:`Microsoft Learn – Build permission for shared semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-build-permissions)
Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},192:{question:`You have a Microsoft Power BI report. The size of the PBIX file is 550 MB. The report is accessed by using an App workspace in shared capacity of powerbi.com.

The report uses an imported dataset that contains one fact table. The fact table contains 12 million rows. The dataset is scheduled to refresh twice a day at 08:00 and 17:00.

The report is a single page that contains 15 custom visuals and 10 default visuals.

Users say that the report is slow to load the visuals when they access and interact with the report.

You need to recommend a solution to improve the performance of the report.

What should you recommend?`,options:{type:`single`,answers:{A:`Replace the default visuals with AppSource visuals.`,B:`Change any DAX measures to use iterator functions.`,C:`Remove unused columns from tables in the data model.`,D:`Increase the number of times that the dataset is refreshed.`}},answer:`C`,alert:``,explanation:`A 550 MB import model is large for shared capacity. Removing unnecessary columns is one of the most effective data reduction techniques: VertiPaq stores data per column, so fewer columns means a smaller model, less memory and faster queries behind the visuals.

(Reducing the number of visuals on the page, especially custom visuals, would also help, but that is not among the options.)`,incorrects_explanation:`• A: AppSource (custom) visuals are not faster than core visuals and often slower; the page already has 15 of them.
• B: Iterators do row-by-row evaluation and do not generally improve performance over simple aggregations.
• D: Refresh frequency affects data freshness, not the query/render speed experienced by users.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Optimization guide for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-optimization)`},193:{question:`You have a Power BI data model that contains two tables named Products and Sales. A one-to-many relationship exists between the tables.

You have a report that contains a report-level filter for Products.

You need to create a measure that will return the percent of total sales for each product. The measure must respect the report-level filter when calculating the total.

How should you complete the DAX measure? To answer, drag the appropriate DAX functions to the correct targets. Each function may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.

NOTE: Each correct selection is worth one point.

(The answer-area image was not available in the source. The measure has the following structure.)

Percent of Total =
VAR AllSales =
    [Target 1] (
        SUM ( 'Sales'[Sales] ),
        [Target 2] ( 'Products'[Product] )
    )
RETURN
    DIVIDE ( SUM ( 'Sales'[Sales] ), AllSales )`,options:{type:`draggable`,answers:{1:`ALLSELECTED`,2:`CALCULATE`}},answer:{"Target 1":`2`,"Target 2":`1`},alert:`The image of the answer area could not be recovered; the structure of the measure has been reconstructed from the original answer.`,explanation:`Percent of Total =
VAR AllSales =
    CALCULATE (
        SUM ( 'Sales'[Sales] ),
        ALLSELECTED ( 'Products'[Product] )
    )
RETURN
    DIVIDE ( SUM ( 'Sales'[Sales] ), AllSales )

CALCULATE is required to evaluate the sum in a modified filter context. ALLSELECTED('Products'[Product]) removes the filter coming from the current product row of the visual but keeps the filters applied from outside the visual, such as the report-level filter, so the denominator is the total of the filtered products only.

Using ALL instead would ignore the report-level filter and return the grand total of all products.`,incorrects_explanation:``,referencies:`Microsoft Learn – ALLSELECTED function (DAX) (https://learn.microsoft.com/en-us/dax/allselected-function-dax)
Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)`},194:{question:`You receive annual sales data that must be included in Power BI reports.

From Power Query Editor, you connect to the Microsoft Excel source shown in the following exhibit. (The exhibit image was not available in the source; it shows a table with the columns Month, MonthNumber and one column per year, such as 2019, 2020 and 2021, containing the sales values.)

You need to create a report that meets the following requirements:

• Visualizes the Sales value over a period of years and months
• Adds a slicer for the month
• Adds a slicer for the year

Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,answers:{1:`Rename the Attribute column as Year and the Value column as Sales.`,2:`Select the Month and MonthNumber columns.`,3:`Select Unpivot other columns.`}},answer:[`2`,`3`,`1`],alert:`The images of the exhibit and the list of actions could not be recovered; the answer is based on the original text.`,explanation:`The source is in a wide (crosstab) layout with one column per year, which cannot be used for a Year slicer or a time axis. It must be unpivoted to a long layout.

Select the columns that must stay fixed (Month and MonthNumber) and choose Unpivot Other Columns: every year column becomes rows in two new columns, Attribute (the year) and Value (the sales). Unpivot Other Columns also keeps working when new year columns are added.

Finally rename Attribute to Year and Value to Sales so the columns can be used meaningfully in the slicers and visuals.`,incorrects_explanation:``,referencies:`Microsoft Learn – Unpivot columns (https://learn.microsoft.com/en-us/power-query/unpivot-column)`},195:{question:`You have a Power BI report that contains one page. The page contains two line charts and one bar chart.

You need to ensure that users can perform the following tasks for all three visuals:

• Switch the measures used in the visuals.
• Change the visualization type.
• Add a legend.

The solution must minimize development effort.

What should you do?`,options:{type:`single`,answers:{A:`Enable personalization for each visual.`,B:`Create a bookmark for each acceptable combination of visualization type, measure, and legend in the bar chart.`,C:`Edit the interactions between the three visuals.`,D:`Enable personalization for the report.`}},answer:`D`,alert:``,explanation:`Personalize visuals lets report consumers change the visual type, swap measures and dimensions, and add or remove a legend without edit permissions. Turning it on once in the report settings enables it for all visuals in the report, which is the least effort.`,incorrects_explanation:`• A: Per-visual settings work but require configuring each visual; the report-level setting does it in one step.
• B: Bookmarks for every combination are very laborious and only cover the bar chart.
• C: Edit interactions controls cross-filtering/highlighting, not visual type, measures or legends.`,referencies:`Microsoft Learn – Let users personalize visuals in a report (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-personalize-visuals)`},196:{question:`The Sales table contains records of sales by day from the last five years up until today's date.

You plan to create a measure to return the total sales of March 2021 when March 2022 is selected.

Which DAX expression should you use?`,options:{type:`single`,image:`image/PL-300/PL-300-options-196.png`,answers:{A:`TOTALYTD(SUM(Sales[Sales]), dimDate[Date])`,B:`CALCULATE(SUM(Sales[Sales]), SAMEPERIODLASTYEAR(dimDate[Date]))`,C:`SUM(Sales[Sales])`,D:`CALCULATE(SUM(Sales[Sales]), PREVIOUSYEAR(dimDate[Date]))`}},answer:`B`,alert:``,explanation:`SAMEPERIODLASTYEAR returns the dates in the current filter context shifted back one year, keeping the same granularity. With March 2022 selected, it returns the dates of March 2021, so CALCULATE sums the sales of March 2021.`,incorrects_explanation:`• A: TOTALYTD returns the year-to-date total of the current year (January–March 2022), not March 2021.
• C: A plain SUM returns the sales of the selected period (March 2022).
• D: PREVIOUSYEAR returns all dates of the previous year, so it would return the whole of 2021, not only March 2021.`,referencies:`Microsoft Learn – SAMEPERIODLASTYEAR function (DAX) (https://learn.microsoft.com/en-us/dax/sameperiodlastyear-function-dax)
Microsoft Learn – PREVIOUSYEAR function (DAX) (https://learn.microsoft.com/en-us/dax/previousyear-function-dax)
Microsoft Learn – TOTALYTD function (DAX) (https://learn.microsoft.com/en-us/dax/totalytd-function-dax)`},197:{question:`You have a Power BI report named Report1 and a dashboard named Dashboard1. Report1 contains a line chart named Sales by month.

You pin the Sales by month visual to Dashboard1.

In Report1, you change the Sales by month visual to a bar chart.

You need to ensure that the bar chart displays on Dashboard1.

What should you do?`,options:{type:`single`,answers:{A:`Edit the details for the dashboard tile of Dashboard1.`,B:`Select Refresh visuals for Dashboard1.`,C:`Pin the Sales by month bar chart to Dashboard1.`,D:`Refresh the dataset used by Report1 and Dashboard1.`}},answer:`C`,alert:``,explanation:`A dashboard tile keeps the visual type and formatting it had when it was pinned. Its data refreshes, but changing the visual in the report (line chart to bar chart) does not update the tile. To show the bar chart, pin the updated visual to Dashboard1 again (and remove the old tile if needed).`,incorrects_explanation:`• A: Tile details only change title, subtitle, link and similar settings, not the visual type.
• B: Refreshing dashboard tiles updates data/cache, not the visual type.
• D: A dataset refresh updates the data shown, not the pinned visual's type.`,referencies:`Microsoft Learn – Pin a tile to a Power BI dashboard from a report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-pin-tile-from-report)`},198:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

From Power Query Editor, you profile the data shown in the following exhibit.

image/PL-300/PL-300-options-198.png

The IoT ID column is unique to each row in the query.

You need to analyze IoT events by the hour and day of the year. The solution must improve dataset performance.

Solution: You change the IoT DateTime column to the Date data type.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Converting IoT DateTime to Date reduces cardinality (better compression), but it discards the time portion, so events can no longer be analyzed by hour. The analytical requirement is not met.

A solution that meets both goals is to split the column into a Date column and a Time (or Hour) column, which keeps the information while lowering cardinality.`,incorrects_explanation:`• A: The Date type removes the time of day, making hourly analysis impossible.`,referencies:`Microsoft Learn – Data types in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-types)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},199:{question:`You use Power BI Desktop to load data from a Microsoft SQL Server database. While waiting for the data to load, you receive the following error.

image/PL-300/PL-300-options-199.png

You need to resolve the error.

What are two ways to achieve the goal? Each correct answer presents a complete solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Split long-running queries into subsets of columns and use Power Query to merge the queries.`,B:`Disable query folding on long-running queries.`,C:`Reduce the number of rows and columns returned by each query.`,D:`Use Power Query to combine long-running queries into one query.`}},answer:[`A`,`C`],alert:``,explanation:`The error is a SQL Server timeout: the query takes longer than the allowed command timeout. The fix is to make each query sent to the source cheaper.

Reducing the rows and columns returned (C) lowers the work and data transfer per query. Splitting a wide long-running query into several queries that each return a subset of columns, and merging them in Power Query (A), makes each source query shorter so it finishes within the timeout.`,incorrects_explanation:`• B: Disabling query folding pushes more work to Power Query and retrieves more data, making the load slower.
• D: Combining long-running queries creates an even heavier query, making timeouts more likely.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Overview of query evaluation and query folding in Power Query (https://learn.microsoft.com/en-us/power-query/query-folding-basics)`},200:{question:`You have a CSV file that contains user complaints. The file contains a column named Logged. Logged contains the date and time each complaint occurred. The data in Logged is in the following format: 2018-12-31 at 08:59.

You need to be able to analyze the complaints by the logged date and use a built-in date hierarchy.

What should you do?`,options:{type:`single`,answers:{A:`Apply a transformation to extract the last 11 characters of the Logged column and set the data type of the new column to Date.`,B:`Change the data type of the Logged column to Date.`,C:`Split the Logged column by using "at" as the delimiter.`,D:`Apply a transformation to extract the first 11 characters of the Logged column.`}},answer:`C`,alert:``,explanation:`"2018-12-31 at 08:59" is not a format Power Query can convert directly because of the word "at". Split Column by Delimiter using "at" produces a date part (2018-12-31) and a time part (08:59). Power Query automatically adds a Changed Type step after the split, detecting the first column as Date, so it gets the built-in date hierarchy.`,incorrects_explanation:`• A: The last 11 characters are "at 08:59" plus spaces — the time part, not the date.
• B: Changing the type directly fails (errors) because the text contains "at".
• D: Extracting the first 11 characters keeps the column as text (with a trailing space) and no data type change is applied, so there is no date hierarchy.`,referencies:`Microsoft Learn – Split columns by delimiter (https://learn.microsoft.com/en-us/power-query/split-columns-delimiter)
Microsoft Learn – Auto date/time in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-auto-date-time)`},201:{question:`In Power Query Editor, you have three queries named ProductCategory, ProductSubCategory, and Product.

Every Product has a ProductSubCategory. Not every ProductSubCategory has a parent ProductCategory.

You need to merge the three queries into a single query. The solution must ensure the best performance in Power Query.

How should you merge the tables? To answer, drag the appropriate merge types to the correct queries. Each merge type may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.

NOTE: Each correct selection is worth one point.

(The answer-area image was not available in the source.)`,options:{type:`draggable`,answers:{1:`Inner`,2:`Left outer`}},answer:{"Product merged with ProductSubCategory":`1`,"ProductSubCategory merged with ProductCategory":`2`},alert:`The image of the answer area could not be recovered; the labels of the boxes have been deduced from the question text.`,explanation:`Product → ProductSubCategory: every product has a subcategory, so an inner join returns exactly the same rows as a left outer join, and an inner join is the cheaper operation.

ProductSubCategory → ProductCategory: some subcategories have no parent category. An inner join would drop those subcategories (and their products), so a left outer join is required to keep all rows, with nulls for the missing category.`,incorrects_explanation:``,referencies:`Microsoft Learn – Merge queries overview (https://learn.microsoft.com/en-us/power-query/merge-queries-overview)
Microsoft Learn – Inner join (https://learn.microsoft.com/en-us/power-query/merge-queries-inner)
Microsoft Learn – Left outer join (https://learn.microsoft.com/en-us/power-query/merge-queries-left-outer)`},202:{question:`What should you do to address the existing environment data concerns?`,options:{type:`single`,answers:{A:`a calculated column that uses the following formula: ABS(Sales[sales_amount])`,B:`a measure that uses the following formula: SUMX(FILTER('Sales', 'Sales'[sales_amount] < 0), [sales_amount])`,C:`a measure that uses the following formula: SUM(Sales[sales_amount])`,D:`a calculated column that uses the following formula: IF(ISBLANK(Sales[sales_amount]), 0, Sales[sales_amount])`}},answer:`B`,alert:``,explanation:`In the Litware case study, the data concern is: "You plan to verify the sales data for negative sales amounts."

The measure in option B filters the Sales table to the rows where sales_amount is less than 0 and sums them with SUMX. It returns the total of negative sales amounts (blank if there are none), so you can verify whether and where negative values exist, by any dimension in a report.`,incorrects_explanation:`• A: ABS converts negative amounts to positive, hiding them instead of verifying them.
• C: A plain SUM nets positive and negative amounts together, so negative values cannot be identified.
• D: This column only replaces blanks with 0; it does nothing about negative amounts.`,referencies:`Microsoft Learn – SUMX function (DAX) (https://learn.microsoft.com/en-us/dax/sumx-function-dax)
Microsoft Learn – FILTER function (DAX) (https://learn.microsoft.com/en-us/dax/filter-function-dax)`},203:{question:`You publish a dataset that contains data from an on-premises Microsoft SQL Server database. The dataset must be refreshed daily.

You need to ensure that the Power BI service can connect to the database and refresh the dataset.

Which four actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.

(The image with the list of actions was not available in the source.)`,options:{type:`sortable`,answers:{1:`Add a data source.`,2:`Add the dataset owner to the data source.`,3:`Configure a scheduled refresh.`,4:`Configure an on-premises data gateway.`}},answer:[`4`,`1`,`2`,`3`],alert:`The image with the list of actions could not be recovered; the sequence is based on the original answer, which is consistent with the documentation.`,explanation:`An on-premises SQL Server is reachable from the Power BI service only through an on-premises data gateway, so first install and configure (register) the gateway.

Then, in the gateway's connection management, add the SQL Server database as a data source (server, database and credentials), and add the dataset owner as a user of that data source so the dataset can be mapped to it.

Finally, in the dataset settings, map the dataset to the gateway connection and configure a daily scheduled refresh. A virtual network data gateway is for Azure VNet sources, not on-premises servers.`,incorrects_explanation:``,referencies:`Microsoft Learn – What is an on-premises data gateway? (https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem)
Microsoft Learn – Manage your data source - SQL Server (https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-enterprise-manage-sql)
Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh)`},204:{question:`You have a Power BI data model that analyzes product sales over time. The data model contains the following tables.

image/PL-300/PL-300-options-204.png

A one-to-many relationship exists between the tables. The auto date/time option for the data model is enabled.

You need to reduce the size of the data model while maintaining the ability to analyze product sales by month and quarter.

Which two actions should you perform? Each correct answer presents part of the solution. NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Disable the auto date/time option.`,B:`Create a Date table and select Mark as Date Table.`,C:`Create a relationship between the Date table and the Sales table.`,D:`Disable the load on the Date table.`,E:`Remove the relationship between the Product table and the Sales table.`}},answer:[`A`,`C`],alert:`The original gave B and D, but disabling the load of the Date table would remove it from the model and, without turning off auto date/time, the hidden tables of Sales still exist. The most defensible answer is A (turn off auto date/time) and C (relate the Date table to Sales); B is a debatable alternative because marking the table does not relate it to Sales.`,explanation:`The Sales table has three Date columns (Order Date, Ship Date, Delivered Date). With auto date/time enabled, Power BI creates a hidden calendar table (with a Year/Quarter/Month/Day hierarchy) for every date column, which inflates the model. Disabling the auto date/time option removes all of those hidden tables, which is the action that reduces the model size.

To keep analyzing sales by month and quarter, the model needs a single, explicit Date table that contains Month and Quarter columns and that is related to the Sales table. Creating the relationship between the Date table and the Sales table is what lets that table filter the sales rows by month and quarter.`,incorrects_explanation:`• B: Marking a table as a date table only validates it and disables auto date/time for that table's own columns; the hidden tables for the Sales date columns remain, and without a relationship the Date table still cannot filter Sales.
• D: Disabling the load would remove the Date table from the model, so month/quarter analysis would be lost.
• E: Removing the Product–Sales relationship breaks product analysis and does not reduce the size noticeably.`,referencies:`Microsoft Learn – Auto date/time in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-auto-date-time)
Microsoft Learn – Set and use date tables in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-date-tables)`},205:{question:`You have a Power BI report that contains five bookmarks.

You need to add an object to the report from which users can navigate between three specific bookmarks.

How should you complete the task? To answer, drag the appropriate actions to the correct steps. Each action may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content. NOTE: Each correct selection is worth one point.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-205.png`,answers:{1:`Add a Bookmark button.`,2:`Change the Bookmark property for the button.`,3:`Group the other two bookmarks.`,4:`Group the three bookmarks.`}},answer:{"Second step":`4`,"Third step":`2`},alert:``,explanation:`By default, a bookmark navigator shows all the visible bookmarks in the report. To limit it to a subset, first group the three required bookmarks in the Bookmarks pane.

Then select the bookmark navigator and, in the Format pane, change its Bookmarks property from the default All to the new group. The navigator then shows only buttons for the three bookmarks in that group.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create page and bookmark navigators (https://learn.microsoft.com/power-bi/create-reports/button-navigators)
Microsoft Learn – Create report bookmarks in Power BI (https://learn.microsoft.com/power-bi/create-reports/desktop-bookmarks)`},206:{question:`You have a Power BI model that contains a table named Sales and a related date table. Sales contains a measure named Total Sales.

You need to create a measure that calculates the total sales from the equivalent month of the previous year.

How should you complete the calculation? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.

Sales Previous Year =
[Box 1] (
    [Total Sales],
    [Box 2] (
        [Box 3]
    )
)`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`CALCULATE`,2:`EVALUATE`,3:`SUM`,4:`SUMX`},"Box 2":{1:`DATESMTD`,2:`PARALLELPERIOD`,3:`SAMEPERIODLASTYEAR`,4:`TOTALMTD`},"Box 3":{1:`[Date]`,2:`'Date'[Date]`,3:`'Date'[Month]`}}},answer:{"Box 1":`1`,"Box 2":`3`,"Box 3":`2`},alert:``,explanation:`Sales Previous Year =
CALCULATE (
    [Total Sales],
    SAMEPERIODLASTYEAR ( 'Date'[Date] )
)

CALCULATE evaluates [Total Sales] in a modified filter context. SAMEPERIODLASTYEAR returns the dates of the current context shifted back one year, so for each month it returns the same month of the previous year.

Time intelligence functions need a reference to the date column of the date table, which is 'Date'[Date] (not a bare [Date] or the Month column).`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/dax/calculate-function-dax)
Microsoft Learn – SAMEPERIODLASTYEAR function (DAX) (https://learn.microsoft.com/dax/sameperiodlastyear-function-dax)`},207:{question:`You have a Power BI model that contains two tables named Population and Date. The Population table contains two columns named Population Amount and DateKey. DateKey contains date values that represent the first day of a year and are used to create a many-to-one relationship with the Date table.

The Power BI model contains two measures that have the following definitions.

Total Population = SUM ( 'Population'[Population Amount] )
2023 Population = CALCULATE ( [Total Population], 'Date'[Year] = 2023 )

You create a table visual that displays 'Date'[Year] and [2023 Population].

What will the table visual show?`,options:{type:`single`,answers:{A:`one row per year that contains blank values for every year except 2023`,B:`one row per date that contains the population value for the corresponding year repeated in each row`,C:`a single row for the year 2023 that contains the related population value`,D:`one row per year that contains the same value repeated for each year`}},answer:`D`,alert:``,explanation:`The table visual groups by 'Date'[Year], so it shows one row per year. In each row, the filter argument 'Date'[Year] = 2023 of CALCULATE replaces the existing filter on the Year column coming from the visual.

Therefore every row evaluates Total Population for 2023, and the same value is repeated for each year.`,incorrects_explanation:`• A: Blanks would appear only if the filter were added with KEEPFILTERS; a plain column predicate overrides the Year filter.
• B: The visual is grouped by Year, not by Date.
• C: The measure does not filter the visual's rows; all years are still shown.`,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/dax/calculate-function-dax)`},208:{question:`You have a Power BI report that contains the visuals shown in the following table.

image/PL-300/PL-300-options-208.png

You need to modify the location of each visual.

What should you modify for each visual?`,options:{type:`single`,answers:{A:`the layer order`,B:`the padding`,C:`the position`,D:`the tab order`}},answer:`C`,alert:``,explanation:`The location of a visual on the canvas is defined by its horizontal and vertical coordinates. In the Format pane, under General > Properties, the Position settings (Horizontal and Vertical) set those coordinates; dragging the visual on the canvas changes the same values.`,incorrects_explanation:`• A: Layer order controls which overlapping visual is in front (z-order), not its location.
• B: Padding is the inner space between the visual's border and its content.
• D: Tab order is the keyboard navigation sequence for accessibility.`,referencies:``},209:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals.

You have a source that contains a column. The column contains case-sensitive data.

You have a Power BI semantic model in DirectQuery mode. You connect to the model and discover that it contains undefined values and errors.

You need to resolve the issue.

Solution: You add an index key and normalize casing in the data source.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:`Question from a series with ambiguous wording; "Yes" is kept because normalizing the casing at the source removes the case-sensitivity conflict that causes the errors.`,explanation:`The Power BI (VertiPaq/formula) engine is case-insensitive, whereas the source treats values such as "Abc" and "abc" as different. When the column is used as a key or grouping column, these values collide in Power BI, which produces blank (undefined) values, duplicate-key errors and broken relationships.

Normalizing the casing in the data source removes the conflicting values, and adding an index key gives each row a unique, case-independent identifier. Together they resolve the issue, so the solution meets the goal.`,incorrects_explanation:`• B: The solution removes the case-sensitivity conflict at the source, which is the root cause of the errors.`,referencies:`Microsoft Learn – DirectQuery model guidance in Power BI Desktop (https://learn.microsoft.com/power-bi/guidance/directquery-model-guidance)`},210:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals.

You have a Power BI data model that imports a date table and a sales table from an Azure SQL database data source. The sales table has the following date foreign keys:

• Due Date
• Order Date
• Delivery Date

You need to support the analysis of sales over time based on all three dates at the same time.

Solution: For each date foreign key, you add inactive relationships between the sales table and the date table.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Inactive relationships are activated only inside a calculation with USERELATIONSHIP, one at a time. With a single date table, a report cannot slice sales by due date, order date and delivery date simultaneously (for example, filtering by order year while showing delivery months), and with all relationships inactive no date analysis works without dedicated measures.

To analyze by all three dates at the same time, use the role-playing dimension pattern with separate date tables (for example, Due Date, Order Date and Delivery Date tables created as copies of the date table), each with an active relationship to Sales.`,incorrects_explanation:`• A: Inactive relationships cannot filter the sales table by all three dates at the same time.`,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/power-bi/guidance/relationships-active-inactive)`},211:{question:`You have a Power BI semantic model that contains a table named Table1. Table1 contains the following columns:

• WebsiteName
• URL

You need to create a report named Report1 that will contain a table visual. The solution must meet the following requirements:

• Display the website name.
• Enable users to navigate to the website's URL by selecting the website name.

What should you use?`,options:{type:`single`,answers:{A:`Inline hierarchy labels`,B:`Data categories`,C:`URL icons`,D:`Conditional formatting`}},answer:`D`,alert:``,explanation:`In a table or matrix visual, conditional formatting includes a Web URL option under Cell elements. You apply it to the WebsiteName column and base it on the URL field, so the website name is displayed as an active link that opens the corresponding URL.`,incorrects_explanation:`• A: Inline hierarchy labels are a hierarchy display option and have nothing to do with links.
• B: Setting the data category of URL to Web URL makes the URL itself clickable, but it cannot display a different column (WebsiteName) as the link text.
• C: URL icons replace the URL text with a link icon; they do not show the website name as the link.`,referencies:`Microsoft Learn – Apply conditional formatting in tables and matrixes (https://learn.microsoft.com/power-bi/create-reports/desktop-conditional-table-formatting)
Microsoft Learn – Add hyperlinks (URLs) to a table or matrix (https://learn.microsoft.com/power-bi/create-reports/power-bi-hyperlinks-in-tables)`},212:{question:`You have a Power BI workspace that contains a single report named Sales.

You need to add all the visuals from Sales to a dashboard. The solution must ensure that additional visuals added to the page are added automatically to the dashboard.

Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-212.png`,answers:{1:`Open the Sales report.`,2:`Open powerbi.com.`,3:`Create a new report.`,4:`Pin the page.`,5:`Pin each visual.`,6:`Open Power BI Desktop.`}},answer:[`2`,`1`,`4`],alert:`The original answer had "Open Power BI Desktop" as the first step, contradicting its own explanation. Dashboards only exist in the service, so the first step is to open powerbi.com.`,explanation:`Dashboards exist only in the Power BI service, so you start at powerbi.com, not in Power BI Desktop. You then open the Sales report in the workspace.

Finally, you pin the entire report page as a live tile (Pin to a dashboard / Pin a live page). A live page tile shows the whole page and updates when the report page changes, including visuals added later. Pinning each visual would not include visuals added afterwards.`,incorrects_explanation:``,referencies:`Microsoft Learn – Pin a report page to a dashboard (https://learn.microsoft.com/power-bi/create-reports/service-dashboard-pin-live-tile-from-report)`},213:{question:`You have a Power BI app that contains a report named Report1. You add a new page to Report1.

You need to ensure that users can view the new page. The solution must minimize administrative effort.

What should you do?`,options:{type:`single`,answers:{A:`Update the audience in the app.`,B:`Update the app.`,C:`Update the contact information in the app.`,D:`Unpublish and create a new app.`}},answer:`B`,alert:``,explanation:`Changes made to content in the workspace are not visible to app consumers until the app is republished. Selecting Update app in the workspace pushes the latest version of the report, including the new page, to the existing audiences.`,incorrects_explanation:`• A: Audiences control who sees which content; users already have access, but the new page is not published yet.
• C: Contact information is app metadata and does not affect content.
• D: Recreating the app is unnecessary and requires reconfiguring access, which increases effort.`,referencies:`Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/power-bi/collaborate-share/service-create-distribute-apps)`},214:{question:`For the sales department at your company, you publish a Power BI report and a semantic model that imports data from a Microsoft Excel file located in a Microsoft SharePoint folder. The semantic model contains several measures.

You need to create a new Power BI report from the existing data that will use many of the measures created in the initial Power BI semantic model. The solution must minimize development effort.

Which type of data source should you use?`,options:{type:`single`,answers:{A:`an Excel workbook`,B:`a SharePoint folder`,C:`Power BI dataset`,D:`Power BI dataflows`}},answer:`C`,alert:``,explanation:`Connecting to the published Power BI dataset (semantic model) creates a live connection to the existing model, so the new report can reuse its tables, relationships and measures without rebuilding anything.`,incorrects_explanation:`• A: Connecting to the Excel file requires recreating the model and all measures.
• B: The SharePoint folder is only the location of the source file; the model would have to be rebuilt.
• D: Dataflows provide prepared tables but no relationships or measures.`,referencies:`Microsoft Learn – Connect to semantic models in the Power BI service from Power BI Desktop (https://learn.microsoft.com/power-bi/connect-data/desktop-report-lifecycle-datasets)`},215:{question:`You create a Power BI report named RPT1 that contains sales data. The data contains 10 million rows. RPT1 contains 15 different visuals.

Users state that RPT1 is slow to load.

You need to investigate the cause of the issue.

What should you use?`,options:{type:`single`,answers:{A:`Power Query Editor`,B:`Performance analyzer`,C:`Query Diagnostics`,D:`DAX query view`}},answer:`B`,alert:``,explanation:`Performance analyzer in Power BI Desktop records how long each visual takes to load, split into DAX query, visual display and other time. It identifies which visuals or measures cause the slow page load and lets you copy the generated queries for further analysis.`,incorrects_explanation:`• A: Power Query Editor is used to shape data during refresh, not to measure visual rendering.
• C: Query Diagnostics analyzes Power Query (refresh/authoring) steps, not report load time.
• D: DAX query view runs individual queries; it does not measure all visuals on a page.`,referencies:`Microsoft Learn – Use Performance Analyzer to examine report element performance (https://learn.microsoft.com/power-bi/create-reports/desktop-performance-analyzer)`},216:{question:`You have a Power BI semantic model that contains two tables named Sales and Forecast. Both tables contain a date column.

You need to create a calculated table that will cover the range of dates in both tables.

How should you complete the DAX expression? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.

(The answer area image is not available in the source.)

DateRange =
[Box 1] (
    [Box 2] ( Sales, Sales[Date] ),
    [Box 3] ( Forecast, Forecast[Date] )
)`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`CALENDAR`},"Box 2":{1:`MINX`},"Box 3":{1:`MAXX`}}},answer:{"Box 1":`1`,"Box 2":`1`,"Box 3":`1`},alert:`The image of the answer area is not available; the answer has been reconstructed from the original explanation.`,explanation:`DateRange =
CALENDAR (
    MINX ( Sales, Sales[Date] ),
    MAXX ( Forecast, Forecast[Date] )
)

CALENDAR returns a single-column table with a contiguous set of dates between a start date and an end date (inclusive). The start date is the earliest date in Sales (MINX) and the end date is the latest date in Forecast (MAXX), because the forecast extends into the future beyond the actual sales.`,incorrects_explanation:``,referencies:`Microsoft Learn – CALENDAR function (DAX) (https://learn.microsoft.com/dax/calendar-function-dax)
Microsoft Learn – MINX function (DAX) (https://learn.microsoft.com/dax/minx-function-dax)
Microsoft Learn – MAXX function (DAX) (https://learn.microsoft.com/dax/maxx-function-dax)`},217:{question:`You are using Power BI Desktop to profile data in Power Query Editor.

You need to review the percentage of errors and the maximum value of each column.

Which options should you use in Power Query Editor? To answer, drag the appropriate options to the correct requirements. Each option may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content. NOTE: Each correct selection is worth one point.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-217.png`,answers:{1:`Column distribution`,2:`Column profile`,3:`Column quality`,4:`Formula Bar`}},answer:{"Review the percentage of errors":`3`,"Review the maximum value":`2`},alert:``,explanation:`Column quality shows, under each column header, the percentage of Valid, Error and Empty values.

Column profile shows detailed column statistics (count, error, empty, distinct, unique, min, max, etc.) and a value distribution, so it is used to see the maximum value. Column distribution only shows distinct/unique counts and a histogram, and the formula bar shows the M code of a step.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/power-query/data-profiling-tools)`},218:{question:`You have a Power BI semantic model.

You need to create a measure that will contain year-over-year (YOY) revenue. The measure must contain a ratio of change factor compared to the previous year's monthly revenue.

How should you complete the DAX formula? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.

Revenue YoY % =
VAR RevenuePriorYear = CALCULATE([Revenue], [Box 1]('Date'[Date]))
RETURN
    [Box 2] (
        [Revenue] - RevenuePriorYear,
        RevenuePriorYear
    )`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`NEXTYEAR`,2:`PARALLELPERIOD`,3:`PREVIOUSYEAR`,4:`SAMEPERIODLASTYEAR`},"Box 2":{1:`CALCULATE`,2:`DIVIDE`,3:`FACT`,4:`SUM`}}},answer:{"Box 1":`4`,"Box 2":`2`},alert:``,explanation:`Revenue YoY % =
VAR RevenuePriorYear =
    CALCULATE ( [Revenue], SAMEPERIODLASTYEAR ( 'Date'[Date] ) )
RETURN
    DIVIDE (
        [Revenue] - RevenuePriorYear,
        RevenuePriorYear
    )

SAMEPERIODLASTYEAR takes only the dates column and shifts the current period (here, the month) back one year, returning the revenue of the same month in the previous year. PARALLELPERIOD would need extra arguments, PREVIOUSYEAR returns the whole previous year and NEXTYEAR looks forward.

DIVIDE computes (current − prior) / prior and safely returns BLANK when the prior-year revenue is zero or blank.`,incorrects_explanation:``,referencies:`Microsoft Learn – SAMEPERIODLASTYEAR function (DAX) (https://learn.microsoft.com/dax/sameperiodlastyear-function-dax)
Microsoft Learn – DIVIDE function (DAX) (https://learn.microsoft.com/dax/divide-function-dax)`},219:{question:`You use Power BI Desktop to review the data shown in the following exhibit.

image/PL-300/PL-300-options-219.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic. NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"You used [answer choice] on the Date table.":{1:`auto date/time`,2:`bidirectional relationships`,3:`quick measures`},"Configuring the Mark as date table setting for the Date table will remove [answer choice].":{1:`the Date table`,2:`the MonthEndDate date hierarchy from the Date table`,3:`the MonthStartDate column`}}},answer:{"You used [answer choice] on the Date table.":`1`,"Configuring the Mark as date table setting for the Date table will remove [answer choice].":`2`},alert:``,explanation:`The date columns in the Date table (Date, MonthStartDate, MonthEndDate) show the hierarchy icon that auto date/time adds: with auto date/time enabled, Power BI creates a hidden date table and a Year/Quarter/Month/Day hierarchy for each date column.

When a table is marked as a date table, Power BI removes the auto date/time hierarchies (and their hidden tables) for the date columns of that table, so the MonthEndDate hierarchy disappears. The table and its columns themselves are kept.`,incorrects_explanation:``,referencies:`Microsoft Learn – Auto date/time in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-auto-date-time)
Microsoft Learn – Set and use date tables in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-date-tables)`},220:{question:`You have a semantic model that is used infrequently and refreshes every hour.

You receive a notification that the refresh was disabled due to inactivity.

Which two actions will cause the scheduled refresh to resume? Each correct answer presents a complete solution. NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`From the Power BI service, open a report that uses the semantic model.`,B:`From the Power BI service, open a dashboard that uses the semantic model.`,C:`Enable query caching for the semantic model.`,D:`Import the semantic model to Microsoft Excel.`,E:`From PowerShell, run the Get-PowerBIReport cmdlet.`}},answer:[`A`,`B`],alert:``,explanation:`In shared capacity, Power BI pauses the refresh schedule of a semantic model when no user has visited any dashboard or report built on it for two months. Visiting a report or a dashboard that uses the semantic model resumes the scheduled refresh.`,incorrects_explanation:`• C: Query caching is a performance setting and does not count as user activity.
• D: The documented trigger is visiting a report or dashboard in the service.
• E: Get-PowerBIReport only reads report metadata; it is not report usage.`,referencies:`Microsoft Learn – Data refresh in Power BI (https://learn.microsoft.com/power-bi/connect-data/refresh-data)
Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/power-bi/connect-data/refresh-scheduled-refresh)`},221:{question:`You have a semantic model named Model1 that contains the following tables.

image/PL-300/PL-300-options-221.png

There is an active relationship between SaleDate and Date. There is an inactive relationship between ShippingDate and Date.

You need to create a new measure that will display the total amount of sales and support slicing by ShippingDate.

How should you complete the DAX expression? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.

Sales by ShippingDate =
[Box 1] (
    SUM(Sales[SalesAmount]),
    [Box 2] (Sales[ShippingDate], DateTime[Date])
)`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`CALCULATE`,2:`COMBIN`,3:`MATCHBY`,4:`RANK`},"Box 2":{1:`CROSSFILTER`,2:`FILTER`,3:`PATH`,4:`USERELATIONSHIP`}}},answer:{"Box 1":`1`,"Box 2":`4`},alert:``,explanation:`Sales by ShippingDate =
CALCULATE (
    SUM ( Sales[SalesAmount] ),
    USERELATIONSHIP ( Sales[ShippingDate], DateTime[Date] )
)

USERELATIONSHIP activates the inactive relationship between Sales[ShippingDate] and DateTime[Date] for this calculation only. It must be used as a filter argument of a function such as CALCULATE, which evaluates the SUM in the modified filter context.`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/dax/calculate-function-dax)
Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/dax/userelationship-function-dax)`},222:{question:`You have a Power BI semantic model that contains the following table named Employees.

image/PL-300/PL-300-options-222.png

An employee is considered active if the TermDate column for that employee contains no value.

You need to create a DAX measure that will count the number of active employees.

How should you complete the DAX expression? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.

Actives =
[Box 1] (
    COUNTROWS(Employees),
    [Box 2] ('Employees'[TermDate])
)`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`ALLSELECTED`,2:`CALCULATE`,3:`CALCULATETABLE`,4:`FILTER`},"Box 2":{1:`BLANK`,2:`COUNT`,3:`ISBLANK`,4:`ISEMPTY`}}},answer:{"Box 1":`2`,"Box 2":`3`},alert:``,explanation:`Actives =
CALCULATE (
    COUNTROWS ( Employees ),
    ISBLANK ( 'Employees'[TermDate] )
)

ISBLANK('Employees'[TermDate]) is a boolean filter that keeps only the rows without a termination date. CALCULATE applies that filter and COUNTROWS counts the remaining rows, i.e. the active employees (2 in the sample).`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/dax/calculate-function-dax)
Microsoft Learn – ISBLANK function (DAX) (https://learn.microsoft.com/dax/isblank-function-dax)`},223:{question:`You have a Fabric workspace named Workspace1 that contains two Power BI reports named Report1 and Report2. You create a workspace app that contains both reports.

You need to ensure that the app meets the following requirements:

• Report1 must be visible to all the users in your organization.
• Report2 must be visible to only a security group named Group1.

What should you do next?`,options:{type:`single`,answers:{A:`Assign Group1 the Viewer role for Workspace1.`,B:`Share Report1 with the built-in All users security group.`,C:`Create an audience and assign Group1 to the audience.`,D:`Allow access to the hidden content of the app.`}},answer:`C`,alert:``,explanation:`App audiences let a single app show different content to different groups. Configure one audience for the entire organization that shows only Report1, and create another audience assigned to Group1 in which Report2 is visible (Report1 can also be included). Each audience sees only the content enabled for it.`,incorrects_explanation:`• A: A workspace role gives access to all workspace content and does not configure the app.
• B: Direct sharing is separate from the app and does not restrict Report2 inside the app.
• D: This setting lets users open hidden app content; it does not restrict Report2 to Group1.`,referencies:`Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/power-bi/collaborate-share/service-create-distribute-apps)`},224:{question:`You have a semantic model in import mode that contains the model shown in the following exhibit.

image/PL-300/PL-300-options-224.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic. NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Changing the [answer choice] setting of the relationships will improve report query performance.":{1:`Cardinality`,2:`Cross filter direction`,3:`Assume Referential Integrity`},"The data model is organized into a [answer choice].":{1:`star schema`,2:`snowflake schema`,3:`denormalized table`}}},answer:{"Changing the [answer choice] setting of the relationships will improve report query performance.":`2`,"The data model is organized into a [answer choice].":`1`},alert:`The original said "Assume Referential Integrity", but that option is only available for DirectQuery relationships and the model is an import model. The relationships in the exhibit are bidirectional, so what improves performance is changing the Cross filter direction.`,explanation:`All the relationships in the exhibit are bidirectional (double arrows). Bidirectional filtering forces the engine to propagate filters in both directions and can produce ambiguous paths, which hurts query performance. Changing the cross filter direction to Single (dimension → fact) improves performance.

Assume Referential Integrity is available only for relationships between DirectQuery tables from the same source, so it cannot be set in this import model. Cardinality is already one-to-many and correct.

The Employee fact table is in the center and each dimension table (Date, Gender, BU, Ethnicity, etc.) is related directly to it, with no dimension-to-dimension chains, so the model is a star schema.`,incorrects_explanation:``,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Bi-directional relationship guidance (https://learn.microsoft.com/power-bi/guidance/relationships-bidirectional-filtering)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/power-bi/guidance/star-schema)`},225:{question:`You are using Power BI Desktop to profile data in Power Query Editor. Table data is displayed as shown in the following exhibit.

image/PL-300/PL-300-options-225.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic. NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Before you can transform the date column to show only the day, you must [answer choice].":{1:`change the data type.`,2:`use the Parse command on the column.`,3:`use the Replace Values command on the column.`},"To fix the error displayed for the data.Entries.menuAmount column, you must [answer choice].":{1:`change the data type.`,2:`rename the column`,3:`use Conditional Formatting.`}}},answer:{"Before you can transform the date column to show only the day, you must [answer choice].":`1`,"To fix the error displayed for the data.Entries.menuAmount column, you must [answer choice].":`1`},alert:``,explanation:`The date column has the ABC/123 (Any) type, so the Date transformations (such as extracting the day) are not available. You must first change its data type to Date.

The data.Entries.menuAmount column was typed as Date, so numeric amounts were converted to dates (01/01/1900, 02/01/1900) and a value that cannot be converted produced an Error. Changing the column to the correct numeric type (Decimal number or Fixed decimal number) fixes the error.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data types in Power Query (https://learn.microsoft.com/power-query/data-types)
Microsoft Learn – Dealing with errors in Power Query (https://learn.microsoft.com/power-query/dealing-with-errors)
Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/power-query/data-profiling-tools)`},226:{question:`You need to create a DAX measure in the data model that only allows users to see projections at the appropriate levels of granularity.

How should you complete the measure? To answer, drag the appropriate values to the correct targets. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content. NOTE: Each correct selection is worth one point.

Total Projected Revenue =
[Target 1] (
    NOT ( [Target 2] ( 'Date'[Date] ) ),
    [Target 3] ( Projection[Revenue Projection] )
)`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-226.png`,answers:{1:`AND`,2:`IF`,3:`ISFILTERED`,4:`KEEPFILTERS`,5:`SUM`,6:`SUMX`}},answer:{"Target 1":`2`,"Target 2":`3`,"Target 3":`5`},alert:``,explanation:`Total Projected Revenue =
IF (
    NOT ( ISFILTERED ( 'Date'[Date] ) ),
    SUM ( Projection[Revenue Projection] )
)

Revenue projections are set at the monthly level, so they must not be shown by day. ISFILTERED('Date'[Date]) returns TRUE when the visual filters individual dates; NOT inverts it, so IF returns the projection only at month, quarter or year level and BLANK at day level.

SUM takes a column, which matches the single-column argument; SUMX would need a table and an expression.`,incorrects_explanation:``,referencies:`Microsoft Learn – ISFILTERED function (DAX) (https://learn.microsoft.com/dax/isfiltered-function-dax)
Microsoft Learn – IF function (DAX) (https://learn.microsoft.com/dax/if-function-dax)`},227:{question:`You need to calculate the last day of the month in the balance sheet data to ensure that you can relate the balance sheet data to the Date table.

Which type of calculation and which formula should you use? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-227.png`,answers:{"Type of calculation":{1:`A DAX calculated column`,2:`A DAX calculated measure`,3:`An M custom column`},Formula:{1:`Date.EndOfMonth(#date([Year], [Month], 1))`,2:`Date.EndOfQuarter(#date([Year], [Month], 1))`,3:`ENDOFQUARTER(DATE('BalanceSheet'[Year],BalanceSheet[Month],1),0)`}}},answer:{"Type of calculation":`3`,Formula:`1`},alert:``,explanation:`The relationship to the Date table needs a physical column in the balance sheet table, so a measure is not an option. Of the formulas offered, only Date.EndOfMonth(#date([Year], [Month], 1)) returns the last day of the month; the other two return the end of the quarter.

That formula is Power Query M (#date builds a date from Year, Month and day 1, and Date.EndOfMonth returns the month's last day), so it must be added as an M custom column in Power Query.`,incorrects_explanation:``,referencies:`Microsoft Learn – Date.EndOfMonth (Power Query M) (https://learn.microsoft.com/powerquery-m/date-endofmonth)
Microsoft Learn – Add a custom column in Power Query (https://learn.microsoft.com/power-query/add-custom-column)`},228:{question:`You need to grant access to the business unit analysts.

What should you configure? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"Permissions required in powerbi.com":{1:`Access permissions to an app`,2:`The Member role to the workspace`,3:`The Viewer role to the workspace`},"Permissions for the profit and loss dataset":{1:`Build`,2:`Delete`,3:`Reshare`}}},answer:{"Permissions required in powerbi.com":`3`,"Permissions for the profit and loss dataset":`1`},alert:`The original gave "Access permissions to an app" for powerbi.com. Granting Build through the app would apply it to all the datasets of the app (including the balance sheet), which is not allowed; the Viewer role of the workspace + Build only on the profit and loss dataset meets all the requirements. This question is debated.`,explanation:`The analysts must see all the content the board sees, must not be able to share the quarterly reports, and their own reports must not end up in the board's package. The Viewer workspace role gives read access to the reports without the ability to edit, publish to the workspace or reshare content, so analysts cannot add reports to the quarterly package. RLS on the profit and loss dataset still restricts them to their business unit.

Build permission on the profit and loss dataset lets analysts create their own reports from that dataset (in their own workspaces). Granting Build only on that dataset also respects the requirement that analysts must not build reports from the balance sheet data; app access with "allow build" would grant Build on every dataset in the app. The Member role would allow editing, publishing and sharing, and Reshare or Delete are not required.`,incorrects_explanation:``,referencies:`Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/power-bi/collaborate-share/service-roles-new-workspaces)
Microsoft Learn – Build permission for shared semantic models (https://learn.microsoft.com/power-bi/connect-data/service-datasets-build-permissions)`},229:{question:`You need to recommend a strategy to consistently define the business unit, department, and product category data and make the data usable across reports.

What should you recommend?`,options:{type:`single`,answers:{A:`Create a shared dataset for each standardized entity.`,B:`Create dataflows for the standardized data and make the dataflows available for use in all imported datasets.`,C:`For every report, create and use a single shared dataset that contains the standardized data.`,D:`For the three entities, create exports of the data from the Power BI model to Excel and store the data in Microsoft OneDrive for others to use as a source.`}},answer:`B`,alert:``,explanation:`Contoso wants common logic for business units, products and departments to be used across all reports, including but not limited to the board reports. Dataflows centralize that data preparation in the Power BI service; every dataset author can import the same standardized entities, so the definitions are consistent everywhere and maintained in one place.`,incorrects_explanation:`• A: Separate datasets per entity cannot be combined into other models and fragment the solution.
• C: One dataset for every report would mix unrelated data (e.g., balance sheet and P&L) that has different security requirements.
• D: Manual Excel exports are static, error-prone and require manual maintenance.`,referencies:`Microsoft Learn – Introduction to dataflows and self-service data prep (https://learn.microsoft.com/power-bi/transform-model/dataflows/dataflows-introduction-self-service)`},230:{question:`Once the profit and loss dataset is created, which four actions should you perform in sequence to ensure that the business unit analysts see the appropriate profit and loss data?

To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-230.png`,answers:{1:`From powerbi.com, assign the analysts the Contributor role to the workspace.`,2:`From powerbi.com, add role members to the roles.`,3:`From Power BI Desktop, add a Table Filter DAX Expression to the roles.`,4:`From Power BI Desktop, create four roles.`,5:`From Power BI Desktop, publish the dataset to powerbi.com.`}},answer:[`4`,`3`,`5`,`2`],alert:``,explanation:`This is the standard row-level security workflow: in Power BI Desktop, create one role per business unit (four roles) and add a table filter DAX expression to each role. Then publish the dataset and, in the Power BI service, assign the analysts (or their groups) to the roles in the dataset's Security settings.

Giving analysts the Contributor role would let them edit content and bypass RLS, because RLS does not apply to Admin, Member or Contributor roles.`,incorrects_explanation:``,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/fabric/security/service-admin-row-level-security)`},231:{question:`What is the minimum number of datasets and storage modes required to support the reports?`,options:{type:`single`,answers:{A:`two imported datasets`,B:`a single DirectQuery dataset`,C:`two DirectQuery datasets`,D:`a single imported dataset`}},answer:`A`,alert:`The original gave "a single imported dataset". Since the analysts must be able to create reports with the profit and loss data but NOT with the balance sheet data, and the Build permission is granted per dataset, two imported datasets are needed.`,explanation:`The balance sheet data is unrelated to the profit and loss data (other than dates) and has different security requirements: analysts must be able to build new reports from the profit and loss dataset but must NOT be able to make new reports by using the balance sheet data. Build permission is granted per dataset, so the two sets of data must be in separate datasets.

Both datasets should use Import mode: the data volumes are small, the reports only need to be refreshed daily (by 5 AM), and the balance sheet data from Business Central and the SharePoint list are imported. Import gives the best performance with scheduled refresh.`,incorrects_explanation:`• B: A single dataset would give analysts Build access to the balance sheet data, and DirectQuery is unnecessary for daily refreshed data.
• C: DirectQuery is not needed; the data only has to be current by 5 AM each day.
• D: With a single dataset, Build permission for the P&L data would also allow reports on the balance sheet data, which is not allowed.`,referencies:`Microsoft Learn – Semantic model modes in the Power BI service (https://learn.microsoft.com/power-bi/connect-data/service-dataset-modes-understand)
Microsoft Learn – Build permission for shared semantic models (https://learn.microsoft.com/power-bi/connect-data/service-datasets-build-permissions)`},232:{question:`Which DAX expression should you use to get the ending balances in the balance sheet reports?`,options:{type:`single`,answers:{A:`CALCULATE ( SUM ( BalanceSheet[BalanceAmount] ), DATESQTD ( 'Date'[Date] ) )`,B:`CALCULATE ( SUM ( BalanceSheet[BalanceAmount] ), LASTDATE ( 'Date'[Date] ) )`,C:`FIRSTNONBLANK ( 'Date'[Date], SUM ( BalanceSheet[BalanceAmount] ) )`,D:`CALCULATE ( MAX ( BalanceSheet[BalanceAmount] ), LASTDATE ( 'Date'[Date] ) )`}},answer:`B`,alert:``,explanation:`The balance sheet table holds the final balance of each account per month, related to the Date table on the last day of the month. Balances are semi-additive: they must be summed across accounts but not across time.

LASTDATE('Date'[Date]) returns the last date of the current filter context (e.g., the last day of the quarter), and CALCULATE evaluates the SUM of BalanceAmount only for that date, which returns the ending balance of the period for all accounts.`,incorrects_explanation:`• A: DATESQTD sums all the monthly balances of the quarter to date, which double-counts balances.
• C: FIRSTNONBLANK returns a date (the first one with data), not a balance amount.
• D: MAX returns the largest single account balance on the last day instead of the total of all accounts.`,referencies:`Microsoft Learn – LASTDATE function (DAX) (https://learn.microsoft.com/dax/lastdate-function-dax)
Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/dax/calculate-function-dax)`},233:{question:`Which two types of visualizations can be used in the balance sheet reports to meet the reporting goals? Each correct answer presents part of the solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`a line chart that shows balances by quarter filtered to account categories that are long-term liabilities`,B:`a clustered column chart that shows balances by date (x-axis) and account category (legend) without filters`,C:`a clustered column chart that shows balances by quarter filtered to account categories that are long-term liabilities`,D:`a pie chart that shows balances by account category without filters`,E:`a ribbon chart that shows balances by quarter and accounts in the legend`}},answer:[`A`,`C`],alert:`The original gave A and E. The goal is to show the change in long-term liabilities compared with the previous quarter; both the line chart and the clustered column chart by quarter and filtered to long-term liabilities do so, while the ribbon chart with all the accounts does not focus on it. Corrected answer: A and C.`,explanation:`The balance sheet goal that drives the visual choice is "changes in long-term liabilities from the previous quarter". To show it, the visual must plot balances by quarter and be filtered to the long-term liability account categories, so that each quarter can be compared with the previous one.

Both a line chart (A) and a clustered column chart (C) with quarter on the axis and a filter on long-term liabilities show that quarter-over-quarter change clearly. Because the balance sheet holds month-end balances, the quarter value must be the ending balance of the quarter (for example, a measure based on the last date of the period), not a sum of months.`,incorrects_explanation:`• B: Plotting balances by date for every account category without filters does not isolate long-term liabilities and produces a cluttered chart.
• D: A pie chart shows parts of a whole at one point in time; it cannot show the change from the previous quarter.
• E: A ribbon chart emphasises rank changes between categories; with every account in the legend it does not focus on long-term liabilities, and ranking is not the reporting goal.`,referencies:`Microsoft Learn – Line charts in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-line-chart)
Microsoft Learn – Visualization types in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a)`},234:{question:`How should you distribute the reports to the board? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-234.png`,answers:{"Grant access by":{1:`Sharing individual reports`,2:`Using a workspace membership`,3:`Using an app`},"Grant access to":{1:`A dynamic distribution list`,2:`A mail-enabled security group`,3:`Individual user emails`}}},answer:{"Grant access by":`3`,"Grant access to":`2`},alert:``,explanation:`The board needs a single package of reports with custom navigation and links to supplementary information, and access maintenance must be minimal. A Power BI app bundles the reports and dashboards of a workspace into one package and supports custom navigation and links, so it is the right distribution method.

The case study states that a mail-enabled security group is used to share information with the board. Granting the app audience to that group means board changes are handled by updating group membership in Microsoft Entra ID, without touching Power BI permissions. Dynamic distribution lists cannot be used for sharing, and individual emails increase maintenance.`,incorrects_explanation:``,referencies:`Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps)
Microsoft Learn – Share Power BI reports and dashboards with coworkers and others (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-share-dashboards)`},235:{question:`You need to ensure that the data is updated to meet the report requirements. The solution must minimize configuration effort.

What should you do?`,options:{type:`single`,answers:{A:`From each report in powerbi.com, select Refresh visuals.`,B:`From Power BI Desktop, download the PBIX file and refresh the data.`,C:`Configure a scheduled refresh without using an on-premises data gateway.`,D:`Configure a scheduled refresh by using an on-premises data gateway.`}},answer:`C`,alert:``,explanation:`The reports must be updated by 5 AM each day with minimal manual effort. The sources are an Azure SQL database with a public endpoint and Microsoft Dynamics 365 Business Central, both cloud services that the Power BI service can reach directly.

A scheduled refresh configured in the Power BI service runs automatically every day, and because no on-premises source is involved, no gateway is required. This is the lowest-effort configuration that meets the requirement.`,incorrects_explanation:`• A: Refresh visuals only re-queries the semantic model already loaded; it does not import new data from the sources, and it is manual.
• B: Refreshing in Power BI Desktop and republishing is a manual, repeated process.
• D: A gateway is only required for on-premises (or private network) sources; installing and maintaining one adds unnecessary effort.`,referencies:`Microsoft Learn – Data refresh in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)
Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh)`},236:{question:`You need to create the relationship between the product list and the revenue results. The solution must minimize the time it takes to render visuals.

What should you set as the relationship cardinality?`,options:{type:`single`,answers:{A:`One to one`,B:`Many to one`,C:`One to many`,D:`Many to many`}},answer:`C`,alert:`Options B (many-to-one) and C (one-to-many) describe the same relationship seen from each side; C is kept because the question names the product list first (the 'one' side).`,explanation:`The product list contains one row per product (a dimension table), while the revenue results are provided at the date and product level, so each product appears many times (a fact table). Read from the product list to the revenue results, the relationship is one-to-many.

A regular one-to-many relationship between a dimension and a fact table is the basis of a star schema and is the most efficient relationship type for the VertiPaq engine, which minimizes visual render time.`,incorrects_explanation:`• A: Each product has many revenue rows, so the relationship is not one-to-one.
• B: Many-to-one describes the same relationship read from the revenue results to the product list; given the order in which the tables are named in the question, one-to-many is the expected answer.
• D: Many-to-many relationships are slower and are only needed when neither side has unique values, which is not the case here.`,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
Microsoft Learn – One-to-many relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-one-to-many)`},237:{question:`You need to design the data model to meet the report requirements.

What should you do in Power BI Desktop?`,options:{type:`single`,answers:{A:`From Power Query, use a DAX expression to add columns to the Orders table to calculate the calendar quarter of the OrderDate column, the calendar month of the OrderDate column, the calendar quarter of the ShippedDate column, and the calendar month of the ShippedDate column.`,B:`From Power Query, add columns to the Orders table to calculate the calendar quarter and the calendar month of the OrderDate column.`,C:`From Power BI Desktop, use the Auto date/time option when creating the reports.`,D:`From Power Query, add a date table. Create an active relationship to the OrderDate column in the Orders table and an inactive relationship to the ShippedDate column in the Orders table.`}},answer:`D`,alert:``,explanation:`The Top Customers and Top Products reports filter by order month or quarter, while the On-Time Shipping report filters by shipping month or quarter. The model therefore needs to analyse the Orders table by two different dates.

A single date table related to Orders with an active relationship on OrderDate and an inactive relationship on ShippedDate supports both: most measures use the active relationship, and shipping measures activate the inactive one with USERELATIONSHIP. This follows star schema guidance and keeps the model small.`,incorrects_explanation:`• A: Power Query uses the M language, not DAX; also, adding four date-part columns to the fact table increases model size.
• B: It only covers OrderDate, so the On-Time Shipping report cannot filter by shipping month or quarter.
• C: Auto date/time creates a hidden date table per date column, increasing model size, and is not recommended for production models.`,referencies:`Microsoft Learn – Date table guidance for Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables)
Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive)
Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/en-us/dax/userelationship-function-dax)`},238:{question:`You need to create a measure that will return the percentage of late orders. How should you complete the DAX expression? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.

Late Orders Percent =
VAR OrderCount =
    COUNTROWS ( 'Orders' )
VAR LateOrders =
    [Box 1] (
        COUNTROWS ( 'Orders' ),
        [Box 2] (Order, [Box 3] )
    )
RETURN
    DIVIDE ( LateOrders, OrderCount )`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-238.png`,answers:{"Box 1":{1:`SUM`,2:`COUNTX`,3:`CALCULATE`,4:`CALCULATETABLE`},"Box 2":{1:`FILTER`,2:`ALLEXCEPT`,3:`CALCULATE`,4:`DATESBETWEEN`},"Box 3":{1:`Orders[OrderDate] > Orders[RequiredDate]`,2:`Orders[ShippedDate] >= Orders[OrderDate]`,3:`Orders[ShippedDate] < Orders[RequiredDate]`,4:`Orders[ShippedDate] > Orders[RequiredDate]`}}},answer:{"Box 1":`3`,"Box 2":`1`,"Box 3":`4`},alert:``,explanation:`The completed measure is:

Late Orders Percent =
VAR OrderCount =
    COUNTROWS ( 'Orders' )
VAR LateOrders =
    CALCULATE (
        COUNTROWS ( 'Orders' ),
        FILTER ( Orders, Orders[ShippedDate] > Orders[RequiredDate] )
    )
RETURN
    DIVIDE ( LateOrders, OrderCount )

CALCULATE evaluates COUNTROWS('Orders') in a modified filter context. FILTER iterates the Orders table and keeps only the rows that meet the condition. Northwind Traders defines a late order as one shipped after the required shipping date, so the condition is Orders[ShippedDate] > Orders[RequiredDate]. DIVIDE then returns the ratio of late orders to all orders and handles division by zero.`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – FILTER function (DAX) (https://learn.microsoft.com/en-us/dax/filter-function-dax)`},239:{question:`You need to create the On-Time Shipping report. The report must include a visualization that shows the percentage of late orders.

Which type of visualization should you create?`,options:{type:`single`,answers:{A:`bar chart`,B:`scatterplot`,C:`pie chart`}},answer:`A`,alert:``,explanation:`The On-Time Shipping report must show the percentage of orders shipped late by country and shipping region. A bar chart compares a single measure across categories and supports a country > region hierarchy with drill down, so it is the appropriate visual.`,incorrects_explanation:`• B: A scatterplot shows the relationship between two numeric measures, not a single measure by category.
• C: A pie chart shows parts of a whole; percentages of late orders per country do not add up to a meaningful total, and many categories make it unreadable.`,referencies:`Microsoft Learn – Visualization types in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a)`},240:{question:`You need to create the Top Customers report. Which type of filter should you use, and at which level should you apply the filter? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-240.png`,answers:{"Filter type":{1:`Top N`,2:`Basic`,3:`Advanced`},Level:{1:`Page`,2:`Visual`,3:`Report`}}},answer:{"Filter type":`1`,Level:`2`},alert:`The original indicated the 'Page' level. In Power BI the Top N filter is only available as a visual filter (not at page or report level), so the correct level is 'Visual'.`,explanation:`The Top Customers report must show the top 20 customers by sales amount, so a Top N filter (Top 20 by the sales measure) is required.

In Power BI, the Top N filter type is only available in the Filters on this visual section of the filter pane; page-level and report-level filters offer only Basic and Advanced filtering. The filter is therefore applied at the visual level, and it is re-evaluated as users select a month or quarter, product category, or sales region.`,incorrects_explanation:``,referencies:`Microsoft Learn – Add a filter to a report in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter)
Microsoft Learn – Types of filters in Power BI reports (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-filter-types)`},241:{question:`You need to minimize the size of the semantic model. The solution must meet the report requirements.

What should you do?`,options:{type:`single`,answers:{A:`Filter out discontinued products while importing the Products table.`,B:`Group the Categories table by the CategoryID column.`,C:`Change the OrderID column in the Orders table to the Text data type.`,D:`Remove the QuantityPerUnit column from the Products table.`}},answer:`D`,alert:``,explanation:`Removing columns that no report needs is one of the most effective ways to reduce an Import model's size. None of the reports (Top Products, Top Customers, On-Time Shipping) uses QuantityPerUnit, which is a descriptive text column, so it can be removed without affecting the requirements.`,incorrects_explanation:`• A: Discontinued products still have historical sales; the reports must show the current year and the last three years, so removing them would make the reports incorrect.
• B: CategoryID is already unique in Categories; grouping by it does not reduce size and could remove the descriptive columns.
• C: Text columns use hash encoding and dictionaries and are generally larger than integer columns, so the model would grow.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},242:{question:`You need to configure access for the sales department users. The solution must meet the security requirements.

What should you do?`,options:{type:`single`,answers:{A:`Add the sales department as a member of the reports workspace.`,B:`Add the Azure Active Directory group of the sales department as an Admin of the reports workspace.`,C:`Distribute an app to the users in the Azure Active Directory group of the sales department.`,D:`Share each report to the Azure Active Directory group of the sales department.`}},answer:`B`,alert:`B is kept: the administrative tasks require the Admin role. However, the scenario is contradictory because RLS only applies to users with the Viewer role, and an Admin would not be restricted by region.`,explanation:`The sales department must be able to create, edit, and delete content; manage permissions for workspaces, semantic models, and reports; publish, unpublish, update, and change permissions for an app; and assign Microsoft Entra (Azure AD) groups role-based access to the workspace. Only the Admin workspace role grants all of these, including full management of workspace access.

The security requirements also state that access must be granted to security groups only, so the sales department's group is added to the workspace role rather than individual users.

Note: RLS is enforced only for users with the Viewer role, so in practice an Admin bypasses RLS. The question is focused on the listed administrative tasks, which require the Admin role.`,incorrects_explanation:`• A: It does not use the security group, and the Member role cannot fully manage workspace permissions (for example, it cannot add or remove Admins).
• C: App audiences get read-only access; they cannot create content, manage permissions, or publish the app.
• D: Sharing only grants read (and optionally reshare) access; it does not allow content creation or workspace and app management.`,referencies:`Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)
Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Give users access to workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-give-access-new-workspaces)`},243:{question:`You need to design the data model and the relationships for the Customer Details worksheet and the Orders table by using Power BI. The solution must meet the report requirements.

For each of the following statements, select Yes if the statement is true. Otherwise, select No.

NOTE: Each correct selection is worth one point.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-243.png`,answers:{1:`A relationship must be created between the CustomerID column in the Customer Details worksheet and the CustomerID column in the Orders table.`,2:`The data type of the columns in the relationship between the Customer Details worksheet and the Orders table must be set to Text.`,3:`The Region field used to filter the Top Customers report must come from the Orders table.`}},answer:{1:!1,2:!0,3:!1},alert:`The original gave Yes/No/No. According to the tables in the case, Orders[CustomerID] contains text codes (VINET) that match CustomerCRMID in the Customer Details worksheet, not its integer CustomerID; therefore the relationship is not CustomerID–CustomerID (No) and the columns must be of type Text (Yes).`,explanation:`Statement 1 – No. In the Customer Details worksheet, CustomerID is a sequential integer (1, 2, 3…), while CustomerID in the Orders table is an NCHAR code such as VINET. Those codes match the CustomerCRMID column of the worksheet (ALFKI, ANATR…), so the relationship must be created between Customer Details[CustomerCRMID] and Orders[CustomerID].

Statement 2 – Yes. Both key columns used in that relationship contain alphanumeric codes, so they must be of the Text data type; the columns on both sides of a relationship must have the same data type.

Statement 3 – No. The Orders table has no Region column (only ShipRegion, which is the shipping address). The sales region is an attribute stored in dimension tables (Customer Details / Sales Employees), not in the Orders fact table.`,incorrects_explanation:``,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Data types in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-types)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},244:{question:`You need to create a solution to meet the notification requirements of the warehouse shipping department. What should you do? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.

Populate a [Dropdown 1] by using a card visualization that shows the percentage of late orders in the …, then configure a [Dropdown 2]`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-244.png`,answers:{"Dropdown 1":{1:`report`,2:`bookmark`,3:`dashboard`},"Dropdown 2":{1:`data alert.`,2:`phone view.`,3:`subscription.`}}},answer:{"Dropdown 1":`3`,"Dropdown 2":`1`},alert:``,explanation:`The warehouse shipping department must be notified when the percentage of late orders in the current month exceeds 5%. Data alerts in the Power BI service send notifications when a value crosses a threshold, but they can only be set on dashboard tiles of type card, KPI, or gauge.

Therefore, pin a card that shows the percentage of late orders to a dashboard, and then configure a data alert on that tile with a threshold of 5%. A subscription sends snapshots on a schedule regardless of the value, and phone view only changes the mobile layout.`,incorrects_explanation:``,referencies:`Microsoft Learn – Set data alerts in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts)
Microsoft Learn – Email subscriptions for reports and dashboards in the Power BI service (https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-subscribe)`},245:{question:`You need to create the semantic model.

Which storage mode should you use for the tables in the semantic model?`,options:{type:`single`,answers:{A:`live connection`,B:`Dual`,C:`Import`,D:`DirectQuery`}},answer:`C`,alert:``,explanation:`The sources are small (a 2 GB Azure SQL database and a 5 MB Excel file in SharePoint Online), data only needs to be current as of 7 AM each day, and the reports must provide fast response times. A single semantic model must also combine both sources.

Import mode meets all these requirements: a daily scheduled refresh keeps the data current, VertiPaq gives the fastest query performance, and data from both sources can be combined in one model.`,incorrects_explanation:`• A: A live connection connects to an existing published model; it cannot be used to build a new model from these sources.
• B: Dual is used in composite models together with DirectQuery tables; there is no DirectQuery requirement here.
• D: DirectQuery queries the source for every interaction, giving slower response times, and is not needed because daily refresh is sufficient.`,referencies:`Microsoft Learn – Manage storage mode in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode)
Microsoft Learn – Semantic model modes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand)`},246:{question:`You need to create a relationship in the data model for RLS. What should you do? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.

Create a [Dropdown 1] relationship between the Sales Employees table and the [Dropdown 2].`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Dropdown 1":{1:`one-to-one`,2:`one-to-many`,3:`many-to-one`,4:`many-to-many`},"Dropdown 2":{1:`Orders table`,2:`Suppliers table`,3:`Order Details table`,4:`Customer Details worksheet`}},answer_image:`image/PL-300/PL-300-options-246.png`},answer:{"Dropdown 1":`4`,"Dropdown 2":`1`},alert:`The answer image only shows 'many-to-many'; the second box (Orders table) has been deduced from the scenario and has medium confidence (some sources propose the Customer Details worksheet).`,explanation:`Sales users must see only the data of the sales region they are assigned to in the Sales Employees table, and the RLS filter [EmailAddress] = USERNAME() is applied to Sales Employees. The Orders table has no EmployeeID column, so the filter cannot be propagated by employee; it must be propagated by region.

Each employee is assigned to one region but multiple employees share a region, and many orders belong to each region. Region is therefore not unique on either side, so the relationship between Sales Employees and Orders (on the region / ship region) must be many-to-many, with Sales Employees filtering Orders. The RLS filter then restricts the orders to the user's region.`,incorrects_explanation:``,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Many-to-many relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-many-to-many)
Microsoft Learn – Row-level security (RLS) guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance)`},247:{question:`You need to create a relationship in the dataset for RLS. What should you do? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.

Create a [Dropdown 1] relationship between the Sales Employees table and the [Dropdown 2].`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-247.png`,answers:{"Dropdown 1":{1:`one-to-one`,2:`one-to-many`,3:`many-to-one`,4:`many-to-many`},"Dropdown 2":{1:`Orders table`,2:`Suppliers table`,3:`Order Details table`,4:`Customer Details worksheet`}}},answer:{"Dropdown 1":`4`,"Dropdown 2":`1`},alert:`The original indicated a one-to-many relationship between Sales Employees and Orders, but the Orders table has no EmployeeID and several employees share a region; the relationship by region must be many-to-many (consistent with the answer image of the previous question).`,explanation:`This is the same requirement as the previous question. The RLS rule [EmailAddress] = USERNAME() filters the Sales Employees table, and users must see only the data of their sales region.

The Orders table does not contain an EmployeeID column, so a one-to-many relationship from employees to orders is not possible. The filter must flow through the region: several employees can share a region and many orders exist per region, so the relationship between Sales Employees and Orders is many-to-many, with the filter direction from Sales Employees to Orders.`,incorrects_explanation:``,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Many-to-many relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-many-to-many)
Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},248:{question:`You need to minimize the size of the dataset. The solution must meet the report requirements.

What should you do?`,options:{type:`single`,answers:{A:`Change the OrderID column in the Orders table to the text data type.`,B:`Filter out discontinued products while importing the Product table.`,C:`Remove the QuantityPerUnit column from the Products table.`,D:`Group the Categories table by the CategoryID column.`}},answer:`C`,alert:``,explanation:`Removing columns that are not needed by any report directly reduces the size of an Import model. QuantityPerUnit is a descriptive text column that none of the required reports uses, so removing it meets the requirement without affecting the reports.`,incorrects_explanation:`• A: Converting an integer key to text increases storage size.
• B: Discontinued products have historical sales that the reports must show for the current and last three years.
• D: CategoryID is already unique; grouping by it does not reduce the model size.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},249:{question:`You need to create the dataset.

Which dataset mode should you use?`,options:{type:`single`,answers:{A:`DirectQuery`,B:`Import`,C:`Live connection`,D:`Composite`}},answer:`B`,alert:`The original gave 'Composite' based on a real-time data warehouse that does not exist in the case. The sources are small, only a daily refresh is needed and fast performance is required, so the correct mode is Import (consistent with question 245).`,explanation:`The data volume is small (a 2 GB Azure SQL database and a 5 MB Excel file), data only needs to be current as of 7 AM each day, and the reports must provide fast response times. A single dataset must combine both sources.

Import mode satisfies everything: a daily scheduled refresh meets the freshness requirement, the in-memory engine gives the best interactive performance, and both sources can be combined in one model. There is no real-time or very-large-volume requirement that would justify DirectQuery or a composite model.`,incorrects_explanation:`• A: DirectQuery sends queries to the source for every interaction, which slows response times, and is unnecessary because daily refresh is enough.
• C: A live connection reuses an existing published model and cannot be used to build a new dataset from these sources.
• D: A composite model mixes DirectQuery and Import tables; no table needs DirectQuery here, so it only adds complexity and slower queries.`,referencies:`Microsoft Learn – Semantic model modes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand)
Microsoft Learn – Manage storage mode in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode)
Microsoft Learn – Use composite models in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-composite-models)`},250:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You are modeling data by using Microsoft Power BI. Part of the data model is a large Microsoft SQL Server table named Order that has more than 100 million records. During the development process, you need to import a sample of the data from the Order table.

Solution: You write a DAX expression that uses the FILTER function.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`DAX expressions are evaluated on data that has already been loaded into the model, so a DAX FILTER does not reduce what is imported from SQL Server; all 100 million rows would still be loaded.

To import only a sample, filter the rows in Power Query (for example, keep the top N rows or a date range) or use a SQL statement at the source. With query folding, the filter is pushed to SQL Server as a WHERE / TOP clause.`,incorrects_explanation:`• A: A DAX FILTER only works on data already in the model and does not limit the data imported.`,referencies:`Microsoft Learn – Power Query query folding (https://learn.microsoft.com/en-us/power-query/query-folding-basics)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},251:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You are modeling data by using Microsoft Power BI. Part of the data model is a large Microsoft SQL Server table named Order that has more than 100 million records. During the development process, you need to import a sample of the data from the Order table.

Solution: You add a report-level filter that filters based on the order date.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`A report-level filter only limits what visuals display; it is applied after the data has been loaded into the model, so the whole Order table is still imported.

To import a sample, filter the rows in Power Query (ideally folded to SQL Server) before loading.`,incorrects_explanation:`• A: Report-level filters do not reduce the amount of data imported into the model.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Add a filter to a report in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter)`},252:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You create a parameter named DataSourceExcel that holds the file name and location of a Microsoft Excel data source. You need to update the query to reference the parameter instead of multiple hard-coded copies of the location within each query definition.

Solution: You add a Power Apps custom visual to the report.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`The Power Apps visual embeds a canvas app in a report for interactivity or write-back. It has no effect on Power Query query definitions or data source paths.

To meet the goal, edit each query (for example, the Source step or the Advanced Editor) and replace the hard-coded path with the DataSourceExcel parameter, such as Excel.Workbook(File.Contents(DataSourceExcel), null, true).`,incorrects_explanation:`• A: A report visual cannot change the data source used by Power Query queries.`,referencies:`Microsoft Learn – Using parameters in Power Query (https://learn.microsoft.com/en-us/power-query/power-query-query-parameters)
Microsoft Learn – Power Apps visual for Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-powerapp)`},253:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You create a parameter named DataSourceExcel that holds the file name and location of a Microsoft Excel data source. You need to update the query to reference the parameter instead of multiple hard-coded copies of the location within each query definition.

Solution: You create a new query that references DataSourceExcel.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Creating a new query does not change the existing queries, which still contain the hard-coded file location. The goal requires updating the existing query definitions.

The correct approach is to modify each existing query (in the Source step settings or the Advanced Editor) so that the file path argument is replaced by the parameter, for example Source = Excel.Workbook(File.Contents(DataSourceExcel), null, true).`,incorrects_explanation:`• A: A new query leaves the hard-coded paths in the original queries unchanged.`,referencies:`Microsoft Learn – Using parameters in Power Query (https://learn.microsoft.com/en-us/power-query/power-query-query-parameters)`},254:{question:`You have the visual shown in the Original exhibit.

image/PL-300/PL-300-options-254-1.png

You need to configure the visual as shown in the Modified exhibit.

image/PL-300/PL-300-options-254-2.png

What should you add to the visual?`,options:{type:`single`,answers:{A:`a measure`,B:`a trendline`,C:`a forecast`,D:`an Average line`}},answer:`C`,alert:``,explanation:`The Modified exhibit extends the line beyond the last date (into January 2019) with a projected value and a shaded confidence band. This is the output of the Forecast option in the Analytics pane of a line chart, which uses exponential smoothing on the historical time series and lets you set the forecast length, confidence interval, and seasonality.`,incorrects_explanation:`• A: A measure adds another calculated series; it does not create a projection with a confidence interval.
• B: A trend line fits the existing data points and does not extend the axis with a confidence band.
• D: An Average line is a constant horizontal reference line at the mean value.`,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane)`},255:{question:`You plan to create the chart shown in the following exhibit.

image/PL-300/PL-300-options-255.png

How should you create the dashed horizontal line denoting the 40th percentile of daily sales for the period shown?`,options:{type:`single`,answers:{A:`Create a horizontal line that has a fixed value of 24,000.`,B:`Add a measure to the visual that uses the following DAX expression: Measure = PERCENTILEX.EXC(Sales, Sales[Total Sales], 0.40)`,C:`Add a new percentile line that uses Total Sales as the measure and 40% as the percentile.`,D:`Add a measure to the visual that uses the following DAX expression: Measure = PERCENTILEX.INC(Sales, Sales[Total Sales], 0.40)`}},answer:`C`,alert:``,explanation:`The Analytics pane of a line chart includes a Percentile line. You select the measure (Total Sales) and the percentile (40%), and Power BI draws a dashed horizontal reference line that is recalculated for the data points shown, so it adapts when filters change.`,incorrects_explanation:`• A: A constant line at 24,000 is static and does not represent the 40th percentile when the data or filters change.
• B: Adding a measure to the visual creates another series evaluated per data point, not a single percentile reference line over the period.
• D: Same issue as B: the measure would be evaluated in each date's context instead of drawing one reference line for the whole period.`,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane)`},256:{question:`You have a table that contains sales data and approximately 1,000 rows. You need to identify outliers in the table.

Which type of visualization should you use?`,options:{type:`single`,answers:{A:`area chart`,B:`donut chart`,C:`scatter plot`,D:`pie chart`}},answer:`C`,alert:``,explanation:`A scatter chart plots each data point at the intersection of two numeric values, so points far from the main cluster stand out immediately. Microsoft Learn lists finding outliers as a typical use of scatter charts, and 1,000 rows can be displayed without sampling issues.`,incorrects_explanation:`• A: An area chart shows the magnitude of change over an axis such as time and aggregates values, hiding individual points.
• B: A donut chart shows the proportion of parts to a whole.
• D: A pie chart shows the proportion of parts to a whole and cannot reveal individual outlier values.`,referencies:`Microsoft Learn – Scatter, bubble, and dot plot charts in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-scatter)`},257:{question:`You have a collection of reports for the HR department of your company. You need to create a visualization for the HR department that shows historic employee counts and predicts trends during the next six months.

Which type of visualization should you use?`,options:{type:`single`,answers:{A:`scatter chart`,B:`ribbon chart`,C:`line chart`,D:`key influencers`}},answer:`C`,alert:``,explanation:`A line chart shows a measure over a continuous time axis and, through the Analytics pane, supports a Forecast with a configurable forecast length (for example, six months). It therefore shows both the historic employee counts and the predicted trend.`,incorrects_explanation:`• A: A scatter chart shows the relationship between two numeric values and has no built-in forecast.
• B: A ribbon chart shows rank changes between categories over time and has no forecasting.
• D: Key influencers identifies factors that drive a metric; it does not forecast a time series.`,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane)
Microsoft Learn – Line charts in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-line-chart)`},258:{question:`You have the visual shown in the exhibit.

image/PL-300/PL-300-options-258.png

You need to show the relationship between Total Cost and Total Sales over time.

What should you do?`,options:{type:`single`,answers:{A:`Add a play axis.`,B:`Add a slicer for the year.`,C:`From the Analytics pane, add an Average line.`,D:`Create a DAX measure that calculates year-over-year growth.`}},answer:`A`,alert:``,explanation:`The exhibit is a scatter (bubble) chart of Total Cost versus Total Sales. Adding a date field (for example, Year) to the Play axis well animates the chart through time, showing how the relationship between cost and sales evolves for each point.`,incorrects_explanation:`• B: A slicer shows one selected period at a time; it does not show the change over time in a single visual.
• C: An Average line is a static reference and has no time dimension.
• D: A year-over-year measure is a new calculation and does not show the cost–sales relationship over time in the visual.`,referencies:`Microsoft Learn – Scatter, bubble, and dot plot charts in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-scatter)`},259:{question:`You are creating a column chart visualization. You configure groups as shown in the Groups exhibit.

image/PL-300/PL-300-options-259-1.png

The visualization appears as shown in the Chart exhibit.

image/PL-300/PL-300-options-259-2.png

For each of the following statements, select Yes if the statement is true. Otherwise, select No.

NOTE: Each correct selection is worth one point.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-259-3.png`,answers:{1:`The data is segmented into 10 groups.`,2:`The data was split into deciles.`,3:`To increase the bin size, you must decrease the bin count.`}},answer:{1:!0,2:!1,3:!0},alert:``,explanation:`Statement 1 – Yes. The group uses Bin type = Number of bins with a bin count of 10, and the chart shows 10 columns.

Statement 2 – No. Binning creates intervals of equal width ((4.4 − 2) / 10 = 0.24). Deciles would contain an equal number of rows in each group, but the column heights in the chart differ widely.

Statement 3 – Yes. For a fixed range (min 2, max 4.4), bin size = range / bin count, so a larger bin size requires a smaller bin count.`,incorrects_explanation:``,referencies:`Microsoft Learn – Use grouping and binning in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-grouping-and-binning)`},260:{question:`You build a report to help the sales team understand its performance and the drivers of sales. The team needs to have a single visualization to identify which factors affect success.

Which type of visualization should you use?`,options:{type:`single`,answers:{A:`Key influencers`,B:`Funnel chart`,C:`Q&A`,D:`Line and clustered column chart`}},answer:`A`,alert:``,explanation:`The Key influencers visual is an AI visual that analyses a target metric or outcome and ranks the factors that drive it (for example, what makes a deal more likely to be won). It identifies the drivers of success in a single visual.`,incorrects_explanation:`• B: A funnel chart shows values across sequential stages, not the factors that influence them.
• C: Q&A answers natural-language questions; it does not analyse drivers.
• D: A combo chart compares measures across categories without any driver analysis.`,referencies:`Microsoft Learn – Create key influencers visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-influencers)`},261:{question:`You have five sales regions. Each region is assigned a single salesperson. You have an imported dataset that has a dynamic row-level security (RLS) role named Sales. The Sales role filters sales transaction data by salesperson. Salespeople must see only the data from their region.

You publish the dataset to powerbi.com, set RLS role membership, and distribute the dataset and related reports to the salespeople. A salesperson reports that she believes she should see more data.

You need to verify what data the salesperson currently sees. What should you do?`,options:{type:`single`,answers:{A:`Use the Test as role option to view data as the salesperson's user account.`,B:`Use the Test as role option to view data as the Sales role.`,C:`Instruct the salesperson to open the report in Microsoft Power BI Desktop.`,D:`Filter the data in the reports to match the intended logic in the filter on the sales transaction table.`}},answer:`A`,alert:``,explanation:`With dynamic RLS, the rows returned depend on the identity of the user (USERPRINCIPALNAME()). In the Power BI service, Security > Test as role lets you choose the role and also view the reports as a specific person, so you see exactly the data that the salesperson's account returns.`,incorrects_explanation:`• B: Testing only as the Sales role uses your own identity, so the dynamic filter is evaluated for you, not for the salesperson.
• C: Opening the report in Power BI Desktop does not reproduce the service-side role membership and RLS evaluation for that user.
• D: Manually filtering the report only checks the intended logic; it does not show what the RLS role actually returns for the user.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)`},262:{question:`You have a collection of reports for the HR department of your company. The datasets use row-level security (RLS). The company has multiple sales regions that each has an HR manager.

You need to ensure that the HR managers can interact with the data from their region only. The HR managers must be prevented from changing the layout of the reports.

How should you provision access to the reports for the HR managers?`,options:{type:`single`,answers:{A:`Create a new workspace, copy the datasets and reports, and add the HR managers as members of the workspace.`,B:`Publish the reports to a different workspace other than the one hosting the datasets.`,C:`Publish the reports in an app and grant the HR managers access permission.`,D:`Add the HR managers as members of the existing workspace that hosts the reports and the datasets.`}},answer:`C`,alert:``,explanation:`A Power BI app is the standard way to distribute content to consumers. App audiences get a read-only experience: they can filter, slice and drill, but they cannot edit the report layout or the semantic model.

RLS is enforced for app consumers (and for workspace Viewers), so each HR manager only sees the rows allowed for their region. Workspace Admins, Members and Contributors are not subject to RLS and can edit content.`,incorrects_explanation:`• A: The Member role grants edit permissions and bypasses RLS; copying the datasets also duplicates content and maintenance.
• B: Separating reports and datasets into different workspaces is a deployment pattern; it does not by itself give read-only, RLS-filtered access to the HR managers.
• D: Members can edit the reports and are not subject to RLS, so both requirements fail.`,referencies:`Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps)
Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},263:{question:`Your company plans to completely separate development and production assets such as datasets, reports, and dashboards in Microsoft Power BI.

You need to recommend an application lifecycle strategy. The solution must minimize maintenance to update access and prevent end users from viewing the development assets.

What should you recommend?`,options:{type:`single`,answers:{A:`Create production reports in a separate workspace that uses a shared dataset from the development workspace. Grant the end users access to the production workspace.`,B:`In the same workspace, create separate copies of the assets and append DEV to the names of the copied assets. Grant the end users access to the workspace.`,C:`Create separate workspaces for development and production. Grant the end users access to the production workspace.`,D:`Create one workspace for development. From the workspace, publish an app for production.`}},answer:`C`,alert:``,explanation:`Separate workspaces per environment give a clear security boundary: content creators work in the development workspace and end users are granted access only to the production workspace, so they never see development assets.

Access is managed once at the workspace level, which keeps maintenance low. This is also the foundation of Power BI ALM features such as deployment pipelines, where each stage is a distinct workspace.`,incorrects_explanation:`• A: Production reports would depend on a dataset in the development workspace, so development and production are not completely separated.
• B: Keeping DEV copies in the same workspace exposes development content to every user with access to the workspace.
• D: All assets stay in a single workspace; the app only distributes content, it does not separate development and production assets.`,referencies:`Microsoft Learn – Overview of Fabric deployment pipelines (https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines)
Microsoft Learn – Power BI implementation planning: Content lifecycle management (https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-content-lifecycle-management-overview)`},264:{question:`You have a report page that contains the visuals shown in the following exhibit.

image/PL-300/PL-300-options-264-1.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-264-2.png`,answers:{"Selecting a quarter on the line chart will [answer choice] the clustered column chart.":{1:`cross-filter`,2:`cross-highlight`,3:`not affect`},"Selecting a data point on the Tailspin Toys line on the line chart will [answer choice] the map.":{1:`cross-filter`,2:`cross-highlight`,3:`not affect`}}},answer:{"Selecting a quarter on the line chart will [answer choice] the clustered column chart.":`3`,"Selecting a data point on the Tailspin Toys line on the line chart will [answer choice] the map.":`1`},alert:`The original explanation said "cross-filter" for the column chart and "cross-highlight" for the map, applying the default behavior. In the exhibit (Edit interactions mode) the column chart has the None icon active and the map has the Filter icon active, so the correct answer is "not affect" and "cross-filter".`,explanation:`The exhibit shows the report in Edit interactions mode with the line chart (Quarterly Sales USD by Buying Group) selected. Each of the other visuals displays the interaction icons, and the active option is shown highlighted.

On the clustered column chart (Sales USD for Q1 2016 and Prior Year), the None icon (circle with a slash) is the active one, so selections on the line chart do not affect it.

On the map, only the Filter and None icons are available and Filter is the active one, so selecting a data point on the Tailspin Toys line cross-filters the map (it shows only the data for that selection).`,incorrects_explanation:``,referencies:`Microsoft Learn – Change how visuals interact in a Power BI report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-visual-interactions)`},265:{question:`You are developing a report page. Some users will navigate the report by using a keyboard, and some users will consume the report by using a screen reader.

You need to ensure that the users can consume the content on a report page in a logical order.

What should you configure in Microsoft Power BI Desktop?`,options:{type:`single`,answers:{A:`the bookmark order`,B:`the layer order`,C:`the tab order`,D:`the X position`}},answer:`C`,alert:``,explanation:`The tab order, configured in the Selection pane, defines the sequence in which keyboard users move through the visuals on a page. Screen readers follow the same order, so setting it ensures the content is consumed in a logical sequence regardless of the visual layout.`,incorrects_explanation:`• A: Bookmarks capture report states (filters, visibility); their order does not define keyboard or screen-reader navigation.
• B: Layer order (z-order) controls which overlapping visual is in front; it is visual only.
• D: The X position only sets the horizontal placement of a visual and does not control the navigation sequence.`,referencies:`Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports)
Microsoft Learn – Consume Power BI reports by using accessibility features (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-consuming-tools)`},266:{question:`You create a dashboard by using the Microsoft Power BI service. The dashboard contains a card visual that shows total sales from the current year.

You grant users access to the dashboard by using the Viewer role on the workspace.

A user wants to receive daily notifications of the number shown on the card visual. You need to automate the notifications.

What should you do?`,options:{type:`single`,answers:{A:`Share the dashboard to the user.`,B:`Create a subscription.`,C:`Create a data alert.`,D:`Tag the user in a comment.`}},answer:`B`,alert:`The original gave C (data alert). Alerts are only triggered when the value exceeds a threshold; to receive the number on the card every day on a schedule, the appropriate feature is the subscription (B). Some question banks give C, so confidence is medium.`,explanation:`A subscription sends a scheduled email (for example, daily) with a snapshot of the dashboard and a link to it, so the user automatically receives the current value shown on the card every day. Users with the Viewer role can subscribe themselves to content they can access.

Data alerts are designed for threshold-based notifications: they fire only when the tile value crosses a defined limit after a data refresh, not to report the value on a fixed schedule.`,incorrects_explanation:`• A: Sharing grants access; the user already has access through the Viewer role, and sharing does not send recurring notifications.
• C: A data alert notifies only when the value crosses a threshold after a refresh; it is not a scheduled daily delivery of the number.
• D: Tagging a user in a comment is a one-off manual notification and cannot be scheduled.`,referencies:`Microsoft Learn – Email subscriptions for reports and dashboards in the Power BI service (https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-subscribe)
Microsoft Learn – Set data alerts in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts)`},267:{question:`You have a Microsoft Power BI dashboard.

You need to ensure that consumers of the dashboard can give you feedback that will be visible to the other consumers of the dashboard.

What should you use?`,options:{type:`single`,answers:{A:`Feedback`,B:`Subscribe`,C:`Comments`,D:`Mark as favorite`}},answer:`C`,alert:``,explanation:`Comments can be added to a whole dashboard or to individual tiles, and they are visible to everyone who has access to the dashboard. Users can also @mention colleagues, which makes comments the right tool for shared feedback.`,incorrects_explanation:`• A: Feedback sends product feedback to Microsoft, not to the content owner or other consumers.
• B: Subscribe delivers scheduled email snapshots; it does not collect feedback.
• D: Favorites are a personal shortcut and are not visible to others.`,referencies:`Microsoft Learn – Add comments to a report or dashboard (https://learn.microsoft.com/en-us/power-bi/consumer/end-user-comment)`},268:{question:`You have two Azure SQL databases that contain the same tables and columns. For each database, you create a query that retrieves data from a table named Customers.

You need to combine the Customer tables into a single table. The solution must minimize the size of the data model and support scheduled refresh in powerbi.com.

What should you do? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-268.png`,answers:{"Option to use to combine the Customer tables":{1:`Append Queries`,2:`Append Queries as New`,3:`Merge Queries`,4:`Merge Queries as New`},"Action to perform on the original two SQL database queries":{1:`Delete the queries.`,2:`Disable including the query in report refresh.`,3:`Disable loading the query to the data model.`,4:`Duplicate the queries.`}}},answer:{"Option to use to combine the Customer tables":`2`,"Action to perform on the original two SQL database queries":`3`},alert:``,explanation:`The two tables have the same columns, so their rows must be stacked: that is an append, not a merge (a merge joins tables side by side). Append Queries as New creates a third query that combines both sources while keeping the original queries intact.

To minimize the model size, disable load on the two source queries. They still run during refresh to feed the appended query, but only the combined table is stored in the model. Deleting them would break the appended query, and excluding them from report refresh would leave the combined table stale.`,incorrects_explanation:``,referencies:`Microsoft Learn – Append queries (https://learn.microsoft.com/en-us/power-query/append-queries)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},269:{question:`You have a folder of monthly transaction extracts. You plan to create a report to analyze the transaction data.

You receive the following email message: "Hi. I've put 24 files of monthly transaction data onto the shared drive. Files Transactions201901.csv through Transactions201912.csv have the latest set of columns, but files Transactions201801.csv to Transactions201812.csv have an older layout without the extra fields needed for analysis. Each file contains 10 to 50 transactions."

You get data from the folder and select Combine & Load. The Combine Files dialog box is shown in the exhibit.

image/PL-300/PL-300-options-269-1.png

For each of the following statements, select Yes if the statement is true. Otherwise, select No.

NOTE: Each correct selection is worth one point.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-269-2.png`,answers:{1:`The resulting query will contain all the columns from the 2018 transactions.`,2:`The resulting query will contain all the columns from the 2019 transactions.`,3:`Setting Data Type Detection to Based on first 200 rows will improve import times.`}},answer:{1:!0,2:!1,3:!0},alert:``,explanation:`When you combine files, Power Query builds a sample query from the selected Sample File and applies that transformation (including the column list) to every file. The sample is First file, which is Transactions201801.csv, a 2018 file with the older layout.

Therefore the result contains all the 2018 columns, but the extra columns that exist only in the 2019 files are not included.

Data Type Detection set to Based on entire dataset scans every row to infer types; Based on first 200 rows scans less data and therefore reduces import time.`,incorrects_explanation:``,referencies:`Microsoft Learn – Combine files overview (https://learn.microsoft.com/en-us/power-query/combine-files-overview)
Microsoft Learn – Combine CSV files (https://learn.microsoft.com/en-us/power-query/combine-files-csv)`},270:{question:`You receive revenue data that must be included in Microsoft Power BI reports. You perform an initial load of the data from a Microsoft Excel source as shown in the following exhibit.

image/PL-300/PL-300-options-270-1.png

You plan to create several visuals from the data, including a visual that shows revenue split by year and product.

You need to transform the data to ensure that you can build the visuals. The solution must ensure that the columns are named appropriately for the data that they contain.

Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-270-2.png`,answers:{1:`Select Use Headers as First Row.`,2:`Select Department and Product and Unpivot Other Columns.`,3:`Select Use First Rows as Headers.`,4:`Rename the third column as Year and the fourth column as Revenue.`,5:`Select Department and Product and Unpivot Columns.`,6:`Rename the third column as Revenue and the fourth column as Year.`}},answer:[`3`,`2`,`4`],alert:``,explanation:`The data is in a wide (crosstab) layout with generic headers (Column1…Column6) and the real headers in the first row.

• Use First Rows as Headers promotes Department, Product, 2016, 2017, 2018 and 2019 to column names.
• Selecting Department and Product and choosing Unpivot Other Columns turns the year columns into two columns, Attribute (the year) and Value (the revenue). Unpivot Other Columns also picks up any future year columns automatically.
• Rename the third column (Attribute) to Year and the fourth column (Value) to Revenue.`,incorrects_explanation:``,referencies:`Microsoft Learn – Promote or demote column headers (https://learn.microsoft.com/en-us/power-query/table-promote-demote-headers)
Microsoft Learn – Unpivot columns (https://learn.microsoft.com/en-us/power-query/unpivot-column)
Microsoft Learn – Rename columns (https://learn.microsoft.com/en-us/power-query/rename-columns)`},271:{question:`You view a query named Transactions as shown in the following exhibit.

image/PL-300/PL-300-options-271-1.png

The query gets CSV files from a folder.

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-271-2.png`,answers:{"There are [answer choice] CSV files.":{1:`9`,2:`10`,3:`25`,4:`90`,5:`1,000`},"Removing duplicates based on the Date column will reduce the dataset to [answer choice] rows.":{1:`9`,2:`10`,3:`25`,4:`90`,5:`1,000`}},answer_image:`image/PL-300/PL-300-options-271-3.png`},answer:{"There are [answer choice] CSV files.":`1`,"Removing duplicates based on the Date column will reduce the dataset to [answer choice] rows.":`2`},alert:``,explanation:`The Source.Name column holds the name of the file each row comes from. Its column profile shows 9 distinct values, so the query reads 9 CSV files.

The Date column shows 10 distinct values, and the Column statistics pane confirms Count 90, Distinct 10. The query has 90 rows in total, so profiling based on the top 1,000 rows covers the whole dataset. Removing duplicates on Date keeps one row per distinct value, so 10 rows remain.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)
Microsoft Learn – Work with duplicate values (https://learn.microsoft.com/en-us/power-query/working-with-duplicates)`},272:{question:`You have the tables shown in the following table.

image/PL-300/PL-300-options-272.png

The Impressions table contains approximately 30 million records per month.

You need to create an ad analytics system to meet the following requirements:

• Present ad impression counts for the day, campaign, and Site_name. The analytics for the last year are required.
• Minimize the data model size.

Which two actions should you perform? Each correct answer presents part of the solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Group the impressions by Ad_id, Site_name, and Impression_date. Aggregate by using the CountRows function.`,B:`Create one-to-many relationships between the tables.`,C:`Create a calculated measure that aggregates by using the COUNTROWS function.`,D:`Create a calculated table that contains Ad_id, Site_name, and Impression_date.`}},answer:[`A`,`B`],alert:`The original gave B and C. A COUNTROWS measure does not reduce the size of the model; what minimizes it is grouping the impressions by Ad_id, Site_name and Impression_date (data summarization), so the correct answer is A and B.`,explanation:`The report only needs impression counts by day, campaign and site, so the detail rows (Impression_id, Impression_time) are not required. Grouping the Impressions table in Power Query by Ad_id, Site_name and Impression_date with a Count Rows aggregation reduces roughly 360 million rows per year to one row per ad, site and day. This is the most effective way to minimize the model size (data reduction by summarization).

One-to-many relationships from Campaigns to Ads and from Ads to the grouped impressions table let the counts be sliced by campaign while keeping a star-like model.`,incorrects_explanation:`• C: A COUNTROWS measure adds no storage, but it does nothing to reduce the size of the 30-million-rows-per-month table, so the model is not minimized.
• D: A calculated table is stored in addition to the source table, which increases the model size instead of reducing it.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Group by or summarize rows (https://learn.microsoft.com/en-us/power-query/group-by)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},273:{question:`Your company has training videos that are published to Microsoft Stream.

You need to surface the videos directly in a Microsoft Power BI dashboard.

Which type of tile should you add?`,options:{type:`single`,answers:{A:`video`,B:`custom streaming data`,C:`text box`,D:`web content`}},answer:`D`,alert:``,explanation:`Microsoft Stream provides HTML embed code (an <iframe>) for each video. A web content tile accepts HTML, including iframes, so pasting the Stream embed code renders the video player directly on the dashboard.

The video tile only accepts YouTube or Vimeo URLs.`,incorrects_explanation:`• A: The video tile supports YouTube and Vimeo URLs only, not Microsoft Stream.
• B: Custom streaming data tiles display real-time data from streaming datasets, not videos.
• C: A text box tile shows formatted text and links; it cannot render embedded video.`,referencies:`Microsoft Learn – Add images, videos, and more to your dashboard (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-add-widget)`},274:{question:`You have an API that returns more than 100 columns. The following is a sample of column names:

• client_notified_timestamp
• client_notified_source
• client_notified_sourceid
• client_notified_value
• client_responded_timestamp
• client_responded_source
• client_responded_sourceid
• client_responded_value

You plan to include only a subset of the returned columns. You need to remove any columns that have a suffix of sourceid.

How should you complete the Power Query M code? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.

let
    Source = …,
    rawData = Source{[tableId= "clientData"]}[Data],
    removeSources = [Box 1] (rawData,
        [Box 2] (Table.ColumnNames(rawData),
            each [Box 3] (_, "sourceid")))
in
    removeSources`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-274.png`,answers:{"Box 1":{1:`Table.CombineColumn`,2:`Table.FindText`,3:`Table.FromList`,4:`Table.RemoveColumns`},"Box 2":{1:`List.Contains`,2:`List.Select`,3:`Table.FindText`,4:`Table.FromList`},"Box 3":{1:`Text.Contains`,2:`Text.EndsWith`,3:`Text.From`,4:`Text.StartsWith`}}},answer:{"Box 1":`4`,"Box 2":`2`,"Box 3":`2`},alert:``,explanation:`Table.RemoveColumns removes a list of columns from a table. The list is built by taking all column names with Table.ColumnNames(rawData) and keeping only those that match a condition with List.Select. The condition each Text.EndsWith(_, "sourceid") returns true for names that end with sourceid.

let
    Source = ...,
    rawData = Source{[tableId = "clientData"]}[Data],
    removeSources = Table.RemoveColumns(
        rawData,
        List.Select(
            Table.ColumnNames(rawData),
            each Text.EndsWith(_, "sourceid")
        )
    )
in
    removeSources`,incorrects_explanation:``,referencies:`Microsoft Learn – Table.RemoveColumns (https://learn.microsoft.com/en-us/powerquery-m/table-removecolumns)
Microsoft Learn – List.Select (https://learn.microsoft.com/en-us/powerquery-m/list-select)
Microsoft Learn – Text.EndsWith (https://learn.microsoft.com/en-us/powerquery-m/text-endswith)`},275:{question:`You are building a dataset from a JSON file that contains an array of documents.

You need to import attributes as columns from all the documents in the JSON file. The solution must ensure that date attributes can be used as date hierarchies in Microsoft Power BI reports.

Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-275.png`,answers:{1:`Expand the columns.`,2:`Expand the records.`,3:`Add columns that use data type conversions.`,4:`Set the data types.`,5:`Convert the list to a table.`}},answer:[`5`,`1`,`4`],alert:`Doubt between "Expand the columns" and "Expand the records": both describe expanding the column of records created after converting the list to a table. The original answer is kept.`,explanation:`Power Query opens a JSON array as a list of records.

• Convert the list to a table (To Table): this produces a table with a single column that contains one record per document.
• Expand that column (the expand icon on the column of records) to turn the record fields into individual columns for all documents.
• Set the data types: change the date attributes from text to Date or Date/Time so that Power BI can build date hierarchies.`,incorrects_explanation:``,referencies:`Microsoft Learn – JSON connector (https://learn.microsoft.com/en-us/power-query/connectors/json)
Microsoft Learn – Data types in Power Query (https://learn.microsoft.com/en-us/power-query/data-types)`},276:{question:`You import two Microsoft Excel tables named Customer and Address into Power Query.

Customer contains the following columns:

• Customer ID
• Customer Name
• Phone
• Email Address
• Address ID

Address contains the following columns:

• Address ID
• Address Line 1
• Address Line 2
• City
• State/Region
• Country
• Postal Code

The Customer ID and Address ID columns represent unique rows.

You need to create a query that has one row per customer. Each row must contain City, State/Region, and Country for each customer.

What should you do?`,options:{type:`single`,answers:{A:`Merge the Customer and Address tables.`,B:`Transpose the Customer and Address tables.`,C:`Group the Customer and Address tables by the Address ID column.`,D:`Append the Customer and Address tables.`}},answer:`A`,alert:``,explanation:`Adding columns from a related table is a join, which Power Query performs with Merge Queries. Merging Customer with Address on Address ID (left outer join) and then expanding City, State/Region and Country produces one row per customer with the required address fields.`,incorrects_explanation:`• B: Transpose swaps rows and columns within a single table; it does not combine two tables.
• C: Group By aggregates rows; it does not bring columns from another table.
• D: Append stacks rows of tables with the same structure; these tables have different columns.`,referencies:`Microsoft Learn – Merge queries overview (https://learn.microsoft.com/en-us/power-query/merge-queries-overview)
Microsoft Learn – Append queries (https://learn.microsoft.com/en-us/power-query/append-queries)`},277:{question:`You have a Microsoft Power BI data model that contains three tables named Orders, Date, and City. There is a one-to-many relationship between Date and Orders and between City and Orders.

The model contains two row-level security (RLS) roles named Role1 and Role2. Role1 contains the following filter:

City[State Province] = "Kentucky"

Role2 contains the following filter:

Date[Calendar Year] = 2020

If a user is a member of both Role1 and Role2, what data will they see in a report that uses the model?`,options:{type:`single`,answers:{A:`The user will see data for which the State Province value is Kentucky and the Calendar Year is 2020.`,B:`The user will see data for which the State Province value is Kentucky or the Calendar Year is 2020.`,C:`The user will see only data for which the State Province value is Kentucky.`,D:`The user will receive an error and will not be able to see the data in the report.`}},answer:`B`,alert:``,explanation:`RLS roles are additive: when a user belongs to several roles, they see the union of the data allowed by each role. The user therefore sees all Kentucky orders (any year) plus all 2020 orders (any state), which is equivalent to an OR between the two filters.`,incorrects_explanation:`• A: Role filters are not intersected (AND); multiple roles produce a union.
• C: This ignores the rows granted by Role2.
• D: Membership in several roles is supported and does not raise an error.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Row-level security (RLS) guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance)`},278:{question:`You have a Microsoft Power BI data model that contains three tables named Sales, Product, and Date. The Sales table has an existing measure named Total Sales that sums the total sales from the Sales table.

You need to write a calculation that returns the percentage of total sales that a selected ProductCategoryName value represents. The calculation must respect any slicers on ProductCategoryName and must show the percentage of visible total sales. For example, if there are four ProductCategoryName values, and a user filters one out, a table showing ProductCategoryName and the calculation must sum up to 100 percent.

How should you complete the calculation? To answer, drag the appropriate values to the correct targets. Each value may be used once, more than once, or not at all.

NOTE: Each correct selection is worth one point.

Product Category % of Total 2 =
[Target 1] ([Total Sales],
    [Target 2] ( [Total Sales],
        [Target 3] ( Product[ProductCategoryName] ) ) )`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-278.png`,answers:{1:`ALL`,2:`ALLSELECTED`,3:`CALCULATE`,4:`CALCULATETABLE`,5:`CURRENTGROUP`,6:`DIVIDE`,7:`SUMMARIZE`,8:`TOPN`}},answer:{"Target 1":`6`,"Target 2":`3`,"Target 3":`2`},alert:``,explanation:`Product Category % of Total 2 =
DIVIDE (
    [Total Sales],
    CALCULATE (
        [Total Sales],
        ALLSELECTED ( Product[ProductCategoryName] )
    )
)

DIVIDE performs a safe division of the current category's sales by the denominator.

The denominator uses CALCULATE with ALLSELECTED(Product[ProductCategoryName]): this removes the filter coming from the current row of the visual but keeps the filters applied from outside the visual, such as slicers. The denominator is therefore the total of the visible categories, and the percentages add up to 100%. Using ALL would ignore the slicer and the total would no longer be 100%.`,incorrects_explanation:``,referencies:`Microsoft Learn – ALLSELECTED function (DAX) (https://learn.microsoft.com/en-us/dax/allselected-function-dax)
Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – DIVIDE function (DAX) (https://learn.microsoft.com/en-us/dax/divide-function-dax)`},279:{question:`You are using existing reports to build a dashboard that will be viewed frequently in portrait mode on mobile phones.

You need to build the dashboard.

Which four actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-279.png`,answers:{1:`Pin items from the reports to the dashboard.`,2:`Rearrange, resize, or remove items from the phone view.`,3:`Change the dashboard view to Phone view.`,4:`Open the dashboard.`,5:`Create a phone layout for the existing reports.`}},answer:[`1`,`4`,`3`,`2`],alert:`The original had "Create a phone layout for the existing reports" as the fourth step, which contradicts its own explanation (the mobile layout of the dashboard is edited in Phone view). The correct fourth step is "Rearrange, resize, or remove items from the phone view".`,explanation:`A dashboard is built by pinning visuals from existing reports. Then you open the dashboard, switch from Web view to Phone view (edit mode), and in the phone view you rearrange, resize or remove tiles to create a layout suited to portrait mode.

Creating a phone layout for the reports applies to reports, not to the dashboard, so it is not part of this sequence.`,incorrects_explanation:``,referencies:`Microsoft Learn – Optimize a dashboard for mobile phones (https://learn.microsoft.com/en-us/power-bi/create-reports/service-create-dashboard-mobile-phone)
Microsoft Learn – Pin a tile to a Power BI dashboard from a report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-pin-tile-from-report)`},280:{question:`You have a table that contains the following three columns:

• City
• Total Sales
• Occupation

You need to create a key influencers visualization as shown in the exhibit.

image/PL-300/PL-300-options-280-1.png

How should you configure the visualization? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-280-2.png`,answers:{Analyze:{1:`City`,2:`Occupation`,3:`Total Sales`},"Explain by":{1:`City`,2:`Occupation`,3:`Total Sales`},"Expand by":{1:`City`,2:`Occupation`,3:`Total Sales`}}},answer:{Analyze:`3`,"Explain by":`2`,"Expand by":`1`},alert:``,explanation:`The visual asks "What influences Total Sales to Increase", so Total Sales is the field in Analyze.

The influencer shown is "Occupation is Professional", so Occupation must be in Explain by.

Expand by sets the level of detail at which a measure or summarized field is analyzed. Because Total Sales is analyzed as a measure, City is placed in Expand by to define the granularity of the analysis without being reported as an influencer.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create key influencers visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-influencers)`},281:{question:`You have the dataset shown in the following exhibit.

image/PL-300/PL-300-options-281.png

You need to ensure that the visual shows only the 10 cities that have the highest sales profit.

What should you do?`,options:{type:`single`,answers:{A:`Add a Top N filter to the visual.`,B:`Configure the Sales Profit measure to use the RANKX function.`,C:`Add a calculated column to the table that uses the TOPN function. In the visual, replace Sales Profit with the calculated column.`,D:`Add a calculated column to the table that returns the city name if the city is in the top 10, otherwise the calculated column will return "Not in Top 10". In the visual, replace Sales Profit with the calculated column.`}},answer:`A`,alert:``,explanation:`In the Filters pane, set the City filter type to Top N, show the Top 10 items, and use Sales Profit as the By value field. This is the built-in, no-code way to show only the top 10 cities, and it stays dynamic with other filters.`,incorrects_explanation:`• B: Changing Sales Profit to use RANKX would return a rank instead of the profit and would still require a filter to keep only the top 10.
• C: TOPN returns a table, not a scalar value, so it cannot be used directly as a calculated column value to replace Sales Profit.
• D: The visual would group the other cities under "Not in Top 10" and lose the Sales Profit values; this adds complexity without meeting the requirement.`,referencies:`Microsoft Learn – Add a filter to a report in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter)
Microsoft Learn – Filter types in Power BI reports (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-filter-types)`},282:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have a clustered bar chart that contains a measure named Salary as the value and a field named Employee as the axis. Salary is present in the data as a numerical amount representing US dollars.

You need to create a reference line to show which employees are above the median salary.

Solution: You create an average line by using the Salary measure.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`The average (mean) and the median are different statistics. Salary distributions are usually skewed, so the average line can be far from the median. To show the median, use a Median line or a Percentile line at 50% from the Analytics pane.`,incorrects_explanation:`• A: An average line shows the mean, not the median, so it does not meet the goal.`,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane)`},283:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have a clustered bar chart that contains a measure named Salary as the value and a field named Employee as the axis. Salary is present in the data as a numerical amount representing US dollars.

You need to create a reference line to show which employees are above the median salary.

Solution: You create a percentile line by using the Salary measure and set the percentile to 50%.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`The median is, by definition, the 50th percentile. A Percentile line from the Analytics pane, based on Salary and set to 50%, draws a line at the median salary, so employees whose bars extend beyond the line are above the median.`,incorrects_explanation:`• B: A 50% percentile line is equivalent to a median line, so the solution meets the goal.`,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane)`},284:{question:`You have a query named Customer that imports CSV files from a data lake. The query contains 500 rows as shown in the exhibit.

image/PL-300/PL-300-options-284-1.png

Each file contains deltas of any new or modified rows from each load to the data lake. Multiple files can have the same customer ID.

You need to keep only the last modified row for each customer ID.

Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-284-2.png`,answers:{1:`Filter the Customer query on Modified Date is Latest.`,2:`Merge the CustomerGrouped query into the Customer query based on Customer ID and Modified Date by using a left outer join.`,3:`Remove duplicates in the Customer ID column.`,4:`Duplicate the Customer query and name the new query CustomerGrouped.`,5:`Group the CustomerGrouped query by Customer ID and output the max Modified Date value into a column named Modified Date.`,6:`Merge the two queries based on Customer ID and Modified Date by using an inner join.`}},answer:[`4`,`5`,`6`],alert:``,explanation:`This is the "group and merge" pattern for keeping the latest row per key.

• Duplicate the query so you can compute the latest date per customer separately from the detail rows.
• Group CustomerGrouped by Customer ID with Max of Modified Date: one row per customer with its latest modification date.
• Merge Customer with CustomerGrouped on Customer ID and Modified Date using an inner join: only the detail rows that match the latest date for each customer are kept.

A left outer join would keep all rows, and Remove Duplicates on Customer ID keeps the first occurrence, which is not guaranteed to be the latest one.`,incorrects_explanation:``,referencies:`Microsoft Learn – Group by or summarize rows (https://learn.microsoft.com/en-us/power-query/group-by)
Microsoft Learn – Inner join (https://learn.microsoft.com/en-us/power-query/merge-queries-inner)
Microsoft Learn – Merge queries overview (https://learn.microsoft.com/en-us/power-query/merge-queries-overview)`},285:{question:`You have the line chart shown in the exhibit.

image/PL-300/PL-300-options-285-1.png

You need to modify the chart to meet the following requirements:

• Identify months that have order counts above the mean.
• Display the mean monthly order count.

Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-285-2.png`,answers:{1:`Create a 12-month rolling average quick measure and add the measure to the line chart value.`,2:`From the Analytics pane, add a Median line.`,3:`Select the line chart.`,4:`From the Analytics pane, add an Average line.`,5:`Turn on data labels for the new line.`}},answer:[`3`,`4`,`5`],alert:``,explanation:`The Analytics pane is available only for the selected visual, so first select the line chart. An Average line draws the mean of the monthly order counts, so months above the line are above the mean. Turning on the data label for that line displays the mean value.

A Median line does not show the mean, and a 12-month rolling average is a different measure.`,incorrects_explanation:``,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane)`},286:{question:`You have a Microsoft Power BI report. The size of the PBIX file is 550 MB. The report is accessed by using an app workspace in shared capacity of powerbi.com.

The report uses an imported dataset that contains one fact table. The fact table contains 12 million rows. The dataset is scheduled to refresh twice a day at 08:00 and 17:00.

The report is a single page that contains 15 AppSource visuals and 10 default visuals.

Users say that the report is slow to load the visuals when they access and interact with the report.

You need to recommend a solution to improve the performance of the report.

What should you recommend?`,options:{type:`single`,answers:{A:`Change any DAX measures to use iterator functions.`,B:`Replace the default visuals with AppSource visuals.`,C:`Change the imported dataset to DirectQuery.`,D:`Remove unused columns from tables in the data model.`}},answer:`D`,alert:``,explanation:`The model is large (550 MB) and imported. Removing unused columns is a primary data reduction technique: it shrinks the in-memory VertiPaq model, which makes the model faster to load and query and improves visual rendering and interaction.`,incorrects_explanation:`• A: Iterator functions (SUMX and so on) evaluate row by row and are generally not faster than simple aggregations.
• B: AppSource (custom) visuals are often slower than built-in visuals; adding more of them would not help.
• C: DirectQuery sends queries to the source for every interaction and is usually slower than an Import model.`,referencies:`Microsoft Learn – Optimization guide for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-optimization)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},287:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You are modeling data by using Microsoft Power BI. Part of the data model is a large Microsoft SQL Server table named Order that has more than 100 million records.

During the development process, you need to import a sample of the data from the Order table.

Solution: From Power Query Editor, you import the table and then add a filter step to the query.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:`Ambiguous question: with query folding the filter would be sent to SQL Server and only the sample would be loaded, which would make "Yes" defensible. "No" is kept, which is the usual answer in the series (the filter must be applied at the source, for example with a native SQL query).`,explanation:`The expected answer in this series is No: the solution first imports the whole Order table and only then filters it, so it does not import just a sample of the data. The recommended approach is to limit the data at the source from the start, for example with a native SQL query (SELECT TOP n ... or a WHERE clause) or a parameter-driven filter.

Note that with a SQL Server source a filter step normally folds into the source query, so in practice only the filtered rows would be loaded. This is why some sources consider this solution acceptable.`,incorrects_explanation:`• A: The solution starts by importing the entire 100-million-row table instead of retrieving only a sample from the source.`,referencies:`Microsoft Learn – Query folding overview (https://learn.microsoft.com/en-us/power-query/query-folding-basics)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},288:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You create a parameter named DataSourceExcel that holds the file name and location of a Microsoft Excel data source.

You need to update the query to reference the parameter instead of multiple hard-coded copies of the location within each query definition.

Solution: You modify the source step of the queries to use DataSourceExcel as the file path.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`Power Query parameters are meant to centralize values such as file paths. Changing the Source step of each query to use the parameter (for example, Excel.Workbook(File.Contents(DataSourceExcel), null, true)) removes the hard-coded paths. Any later change of location only requires updating the parameter value.`,incorrects_explanation:`• B: Referencing the parameter in the Source step is exactly how parameters replace hard-coded data source paths.`,referencies:`Microsoft Learn – Using parameters (https://learn.microsoft.com/en-us/power-query/power-query-query-parameters)
Microsoft Learn – Excel.Workbook (https://learn.microsoft.com/en-us/powerquery-m/excel-workbook)`},289:{question:`You have a Power BI report.

You need to create a calculated table to return the 100 highest spending customers.

How should you complete the DAX expression? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.

Top 100 Customers = [Box 1]
    100,
    [Box 2] (FactTransaction, FactTransaction[Customer ID], "Sales", SUM(FactTransaction[Sale])),
    [Sales],
    [Box 3]
)`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-289.png`,answers:{"Box 1":{1:`ASC[`,2:`DESC(`,3:`FILTER(`,4:`SUMMARIZE[`,5:`TOPN(`},"Box 2":{1:`ASC`,2:`DESC`,3:`FILTER`,4:`SUMMARIZE`,5:`TOPN`},"Box 3":{1:`ASC`,2:`DESC`,3:`FILTER`,4:`SUMMARIZE`,5:`TOPN`}}},answer:{"Box 1":`5`,"Box 2":`4`,"Box 3":`2`},alert:``,explanation:`Top 100 Customers =
TOPN (
    100,
    SUMMARIZE (
        FactTransaction,
        FactTransaction[Customer ID],
        "Sales", SUM ( FactTransaction[Sale] )
    ),
    [Sales], DESC
)

SUMMARIZE groups FactTransaction by Customer ID and adds a Sales column with the total spent by each customer. TOPN returns the first 100 rows of that table ordered by [Sales], and DESC makes the order descending so the highest spenders are returned.`,incorrects_explanation:``,referencies:`Microsoft Learn – TOPN function (DAX) (https://learn.microsoft.com/en-us/dax/topn-function-dax)
Microsoft Learn – SUMMARIZE function (DAX) (https://learn.microsoft.com/en-us/dax/summarize-function-dax)`},290:{question:`You have a Power BI tenant. You have reports that use financial datasets and are exported as PDF files.

You need to ensure that the reports are encrypted.

What should you implement?`,options:{type:`single`,answers:{A:`dataset certifications`,B:`row-level security (RLS)`,C:`sensitivity labels`,D:`Microsoft Intune policies`}},answer:`C`,alert:``,explanation:`Microsoft Purview Information Protection sensitivity labels can be applied to Power BI reports. When a report is exported to a supported format such as PDF, Excel or PowerPoint, the label is applied to the exported file and its protection settings, including encryption, are enforced.`,incorrects_explanation:`• A: Certification is an endorsement that marks trusted content; it does not encrypt anything.
• B: RLS restricts which rows users can see in the model; it does not encrypt exported files.
• D: Intune manages devices and apps; it does not apply encryption to files exported from Power BI.`,referencies:`Microsoft Learn – Sensitivity labels in Power BI (https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-security-sensitivity-label-overview)
Microsoft Learn – Endorse your content (https://learn.microsoft.com/en-us/fabric/fundamentals/endorsement-promote-certify)`},291:{question:`You create a report by using Microsoft Power BI Desktop. The report uses data from a Microsoft SQL Server Analysis Services (SSAS) cube located on your company's internal network. You plan to publish the report to the Power BI service.

What should you implement to ensure that users who consume the report from the Power BI service have the most up-to-date data from the cube?`,options:{type:`single`,answers:{A:`a subscription`,B:`a scheduled refresh of the dataset`,C:`an OData feed`,D:`an on-premises data gateway`}},answer:`D`,alert:``,explanation:`A report that connects to an on-premises SSAS cube normally uses a live connection: no data is imported, and every visual sends queries to the cube.

Once the report is published, the Power BI service (cloud) must reach the on-premises SSAS server. The on-premises data gateway provides that secure bridge, so users always see the current data in the cube.`,incorrects_explanation:`• A: A subscription emails a snapshot of a report on a schedule; it does not provide connectivity or data freshness.
• B: Scheduled refresh applies to Import models. With a live connection nothing is imported, and even an import refresh from an on-premises source would itself need a gateway.
• C: An OData feed is a type of data source, not a way to connect the service to an on-premises SSAS cube.`,referencies:`Microsoft Learn – What is an on-premises data gateway? (https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem)
Microsoft Learn – Connect to SSAS multidimensional models in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-ssas-multidimensional)`},292:{question:`You have a Power BI dashboard that monitors the quality of manufacturing processes. The dashboard contains the following elements:

• A line chart that shows the number of defective products manufactured by day.
• A KPI visual that shows the current daily percentage of defective products manufactured.

You need to be notified when the daily percentage of defective products manufactured exceeds 3%.

What should you create?`,options:{type:`single`,answers:{A:`a Q&A visual`,B:`a subscription`,C:`a smart narrative visual`,D:`an alert`}},answer:`D`,alert:``,explanation:`Data alerts in the Power BI service notify you when a value on a dashboard tile goes above or below a threshold you set. Alerts can be set on card, KPI and gauge tiles.

Setting an alert on the KPI tile with the condition "above 0.03 (3%)" sends a notification (Notification Center and optionally email) whenever the data refreshes and exceeds the threshold.`,incorrects_explanation:`• A: A Q&A visual lets users ask natural-language questions; it does not send notifications.
• B: A subscription sends report/dashboard snapshots on a fixed schedule, not when a data condition is met.
• C: A smart narrative visual generates text summaries inside a report; it does not notify users.`,referencies:`Microsoft Learn – Set data alerts in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts)`},293:{question:`You are preparing a financial report in Power BI. You connect to the data stored in a Microsoft Excel spreadsheet by using Power Query Editor as shown in the following exhibit.

image/PL-300/PL-300-options-293-1.png

You need to prepare the data to support the following:

• Visualizations that include all measures in the data over time
• Year-over-year calculations for all the measures

Which four actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-293-2.png`,answers:{1:`Rename the Attribute column as Year`,2:`Rename the Measure column as Year`,3:`Use the first row as headers`,4:`Use headers as the first row`,5:`Unpivot all the columns other than Measure`,6:`Transpose the table`,7:`Change the data type of the Year column to Date`}},answer:[`3`,`5`,`1`,`7`],alert:``,explanation:`The data is in a wide (crosstab) layout: the first row holds the real headers (Measure, 2016…2020) and each year is a separate column.

• Use the first row as headers: promotes Measure and the years to column names.
• Unpivot all the columns other than Measure (Unpivot Other Columns): turns the year columns into rows, producing Attribute (the year) and Value columns.
• Rename the Attribute column as Year: gives the column a meaningful name.
• Change the data type of the Year column to Date: the year values are text after unpivoting; a date type allows sorting, a relationship to a date table and time-intelligence (year-over-year) calculations.

Transposing the table or renaming the Measure column as Year would not produce the long format required.`,incorrects_explanation:``,referencies:`Microsoft Learn – Unpivot columns (https://learn.microsoft.com/en-us/power-query/unpivot-column)
Microsoft Learn – Promote or demote column headers (https://learn.microsoft.com/en-us/power-query/table-promote-demote-headers)
Microsoft Learn – Data types in Power Query (https://learn.microsoft.com/en-us/power-query/data-types)`},294:{question:`You have the data lineage shown in the following exhibit.

image/PL-300/PL-300-options-294-1.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-294-2.png`,answers:{"The CONTOSO dataset is consumed directly by the [answer choice].":{1:`CONTOSO BIKES report`,2:`CONTOSO dashboard`,3:`Realtime dashboard`},"The Realtime dashboard depends on [answer choice].":{1:`one dataset`,2:`two datasets`,3:`three datasets`,4:`four datasets`}}},answer:{"The CONTOSO dataset is consumed directly by the [answer choice].":`1`,"The Realtime dashboard depends on [answer choice].":`3`},alert:`The original indicated "two datasets" for the second drop-down. In the exhibit, the Realtime dashboard receives connections from images, from tweets and also from the CONTOSO BIKES report (based on the CONTOSO dataset), so it depends on three datasets.`,explanation:`In lineage view, connections flow left to right. The only arrow leaving the CONTOSO dataset goes to the CONTOSO BIKES report, so the report is its direct consumer. The CONTOSO and Realtime dashboards consume the dataset only indirectly, through tiles pinned from that report.

The Realtime dashboard receives three connections: from the images dataset, from the tweets dataset, and from the CONTOSO BIKES report (which is built on the CONTOSO dataset). Therefore the dashboard depends on three datasets: images, tweets and CONTOSO.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data lineage (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-data-lineage)`},295:{question:`You have a Q&A visual that displays information from a table named Carriers as shown in the following exhibit.

image/PL-300/PL-300-options-295.png

You need to ensure that users can ask questions by using the term airline or carrier. The solution must minimize changes to the data model.

What should you do?`,options:{type:`single`,answers:{A:`Add a duplicate query named Airline.`,B:`Add airline as a synonym of carrier.`,C:`Rename the carrier column as airline in the Carriers query.`,D:`Rename the query from Carriers to airlines.`}},answer:`B`,alert:``,explanation:`Q&A recognises alternative terms through synonyms defined on tables and columns (in the Model view properties or in the Q&A setup > Field synonyms page). Adding airline as a synonym of carrier lets users use either term, without renaming or duplicating anything in the model.`,incorrects_explanation:`• A: A duplicate query adds a redundant table and increases model size and complexity.
• C: Renaming the column would make airline work but carrier would no longer be the field name, and it changes the model.
• D: Renaming the query changes the model and does not map airline to the carrier column.`,referencies:`Microsoft Learn – Intro to Q&A tooling to train Power BI Q&A (https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-tooling-intro)
Microsoft Learn – Best practices to optimize Q&A in Power BI (https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-best-practices)`},296:{question:`In Power BI Desktop, you are building a sales report that contains two tables. Both tables have row-level security (RLS) configured. You need to create a relationship between the tables. The solution must ensure that bidirectional cross-filtering honors the RLS settings.

What should you do?`,options:{type:`single`,answers:{A:`Create an active relationship between the tables and select Assume referential integrity.`,B:`Create an inactive relationship between the tables and select Assume referential integrity.`,C:`Create an inactive relationship between the tables and select Apply security filter in both directions.`,D:`Create an active relationship between the tables and select Apply security filter in both directions.`}},answer:`D`,alert:``,explanation:`By default RLS filters propagate in a single direction even if the relationship cross-filter direction is Both. To have security filters propagate in both directions, the relationship must be active, set to Both, and have Apply security filter in both directions selected.`,incorrects_explanation:`• A: Assume referential integrity is a DirectQuery performance setting; it does not affect RLS propagation.
• B: An inactive relationship does not propagate filters, and Assume referential integrity is unrelated to RLS.
• C: An inactive relationship does not propagate filters (security filters included), so the option has no effect.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Bi-directional relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering)`},297:{question:`You have a report that includes a card visualization. You need to apply the following conditional formatting to the card while minimizing design effort:

• For values that are greater than or equal to 100, the font of the data label must be dark red.
• For values that are less than 100, the font of the data label must be dark gray.

Which type of format should you use?`,options:{type:`single`,answers:{A:`Color scale`,B:`Rules`,C:`Field value`}},answer:`B`,alert:``,explanation:`Format style Rules lets you define value ranges (e.g. >= 100 and < 100) and assign a specific color to each, directly in the conditional formatting dialog, without writing any DAX.`,incorrects_explanation:`• A: Color scale applies a gradient between minimum and maximum values, not two distinct colors at a threshold.
• C: Field value requires a column or measure that returns a color, i.e. extra DAX work.`,referencies:`Microsoft Learn – Apply conditional formatting in tables and matrixes (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting)`},298:{question:`Note: This question is part of a series of questions that present the same scenario. For your convenience, the scenario is repeated in each question. Each question presents a different goal and answer choices, but the text of the scenario is exactly the same in each question in this series.

Start of repeated scenario.

You have a Microsoft SQL Server database that has the tables shown in the Database Diagram exhibit.

image/PL-300/PL-300-options-298-1.png

You plan to develop a Power BI model as shown in the Power BI Model exhibit.

image/PL-300/PL-300-options-298-2.png

You plan to use Power BI to import data from 2013 to 2015. Product[Subcategory] contains NULL values.

End of repeated scenario.

You implement the Power BI model. You add another table named Territory to the model. A sample of the data is shown in the following table.

image/PL-300/PL-300-options-298-3.png

You need to create a relationship between the Territory table and the Sales table. Which function should you use in the query for Territory before you create the relationship?`,options:{type:`single`,answers:{A:`Table.RemoveMatchingRows`,B:`Table.Distinct`,C:`Table.IsDistinct`,D:`Table.ReplaceMatchingRows`}},answer:`B`,alert:``,explanation:`Territory will be the one side of a one-to-many relationship with Sales on Territory Key, so Territory Key must be unique. The sample shows each key twice (e.g. 1 = United States and USA, 2 = Canada and Can).

Table.Distinct removes duplicate rows; using its optional equation parameter on the key column keeps one row per key:

Table.Distinct(Territory, {"Territory Key"})

This is what Remove Duplicates on the Territory Key column generates in Power Query Editor.`,incorrects_explanation:`• A: Table.RemoveMatchingRows removes rows that match rows from a supplied list; it does not deduplicate a key.
• C: Table.IsDistinct only returns true/false indicating whether the table is distinct; it does not change the data.
• D: Table.ReplaceMatchingRows replaces specific rows with new values; it does not remove duplicates.`,referencies:`Microsoft Learn – Table.Distinct (https://learn.microsoft.com/en-us/powerquery-m/table-distinct)
Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},299:{question:`Note: This question is part of a series of questions that present the same scenario. For your convenience, the scenario is repeated in each question. Each question presents a different goal and answer choices, but the text of the scenario is exactly the same in each question in this series.

Start of repeated scenario.

You have a Microsoft SQL Server database that has the tables shown in the Database Diagram exhibit.

image/PL-300/PL-300-options-299-1.png

You plan to develop a Power BI model as shown in the Power BI Model exhibit.

image/PL-300/PL-300-options-299-2.png

You plan to use Power BI to import data from 2013 to 2015. Product[Subcategory] contains NULL values.

End of repeated scenario.

You implement the Power BI model. You need to add a measure to rank total sales by product. The results must appear as shown in the following table.

image/PL-300/PL-300-options-299-3.png

Which DAX formula should you use?`,options:{type:`single`,answers:{A:`Product Ranking = RANKX ( 'Product', [SalesAmount], , DESC, Skip )`,B:`Product Ranking = RANKX ( ALL ( 'Product' ), [SalesAmount], , DESC, Dense )`,C:`Product Ranking = RANKX ( ALL ( 'Product' ), [SalesAmount], , DESC, Skip )`,D:`Product Ranking = RANKX ( ALL ( 'Product' ), [SalesAmount], , ASC, Dense )`}},answer:`B`,alert:``,explanation:`The expected output ranks the highest sales first (DESC) and, after the tie at rank 1 (Product3 and Product2), the next product gets rank 2, not 3: there are no gaps, which is Dense tie handling.

ALL('Product') removes the product filter so each product is compared against all products:

Product Ranking =
RANKX (
    ALL ( 'Product' ),
    [SalesAmount],
    ,
    DESC,
    Dense
)`,incorrects_explanation:`• A: Without ALL, the table argument is filtered to the current product, so every product gets rank 1; Skip would also leave gaps.
• C: Skip leaves gaps after ties (1, 1, 3, 4, 4), which does not match the expected output.
• D: ASC gives rank 1 to the lowest sales.`,referencies:`Microsoft Learn – RANKX function (DAX) (https://learn.microsoft.com/en-us/dax/rankx-function-dax)
Microsoft Learn – ALL function (DAX) (https://learn.microsoft.com/en-us/dax/all-function-dax)`},300:{question:`You manage a Power BI model that has tables named Sales and Product. You need to ensure that a sales team can view only data that has a CountryRegionName value of United States and a ProductCategory value of Clothing.

What should you do from Power BI Desktop?`,options:{type:`single`,answers:{A:`From Power BI Desktop, create a new role that has the following filter: CountryRegionName = "United States" && ProductCategory = "Clothing"`,B:`Add the following filters in Query Editor: CountryRegionName is United States; ProductCategory is Clothing`,C:`From Power BI Desktop, create a new role that has the following filter: CountryRegionName = "United States"`,D:`Add the following filters to a report: CountryRegionName is United States; ProductCategory is Clothing`}},answer:`A`,alert:``,explanation:`Restricting what a group of users can see is done with row-level security: create a role in Power BI Desktop (Modeling > Manage roles) with a DAX filter that combines both conditions with AND (&&), publish, and add the sales team as members of the role in the service.

In practice each condition is placed on the table that contains the column (e.g. the country filter on Sales or Geography, the category filter on Product); both must be applied to meet the requirement.`,incorrects_explanation:`• B: Power Query filters remove the data from the model for everyone, not only for the sales team.
• C: The role filters only by country; the product category restriction is missing.
• D: Report filters are not a security mechanism; users can change them or access the data through the semantic model.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Row-level security (RLS) guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance)`},301:{question:`Your company plans to use Power BI for 20 users in the sales department. The users will perform the following tasks:

• Access a published Power BI app
• Modify reports in an app workspace
• Share dashboards created in My Workspace

You need to identify which Power BI licenses are required for the tasks. The solution must use the Power BI (free) licenses whenever possible.

Which license should you identify for each task? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-301.png`,answers:{"Access a published Power BI app":{1:`Power BI (free)`,2:`Power BI Pro`},"Modify report in an app workspace":{1:`Power BI (free)`,2:`Power BI Pro`},"Share dashboards created in My Workspace":{1:`Power BI (free)`,2:`Power BI Pro`}}},answer:{"Access a published Power BI app":`1`,"Modify report in an app workspace":`2`,"Share dashboards created in My Workspace":`2`},alert:`The answer "free" for accessing the app is only valid if the workspace is in a Premium/Fabric F64+ capacity; the question does not state it explicitly, but it is the expected answer.`,explanation:`Consuming content (including apps) is possible with a free license when the workspace is hosted on a Premium capacity (or Fabric F64 or larger). Because the free license must be used whenever possible, a free license is chosen for accessing the app.

Editing reports requires a Contributor (or higher) role in a workspace, which needs a Pro (or PPU) license. Sharing content with other users, even from My Workspace, also requires a Pro (or PPU) license.`,incorrects_explanation:``,referencies:`Microsoft Learn – Power BI service features by license type (https://learn.microsoft.com/en-us/power-bi/fundamentals/service-features-license-type)
Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},302:{question:`You have an on-premises Power BI Report Server. You plan to create a report in Power BI Desktop and publish the report to the report server.

Which data source should the report use?`,options:{type:`single`,answers:{A:`Microsoft Azure SQL Database`,B:`a Microsoft SQL Server database`,C:`a Microsoft SQL Server Analysis Services (SSAS) database`,D:`Microsoft Excel`}},answer:`C`,alert:`Power BI Report Server supports several sources (SQL Server, Azure SQL, Excel, etc.); the question is ambiguous and SSAS (live connection) is kept as the expected answer.`,explanation:`Power BI Report Server is an on-premises solution. A connection to SQL Server Analysis Services (tabular or multidimensional) is supported as a live connection, so the report queries the on-premises model directly with no imported data and no refresh plan to maintain.

This is the expected answer for the scenario: it keeps the data in the on-premises enterprise model and always returns current data.`,incorrects_explanation:`• A: Azure SQL Database is a cloud source; it does not fit an on-premises reporting design as well as SSAS.
• B: SQL Server can be used (import or DirectQuery), but the expected answer is the analytical model accessed through a live connection.
• D: An Excel file is a less robust source and requires scheduled refresh on the report server.`,referencies:`Microsoft Learn – Power BI report data sources in Power BI Report Server (https://learn.microsoft.com/en-us/power-bi/report-server/data-sources)
Microsoft Learn – Create a Power BI report for Power BI Report Server (https://learn.microsoft.com/en-us/power-bi/report-server/quickstart-create-powerbi-report)`},303:{question:`You have a Power BI app named App1. The privacy for the App1 workspace is set to Private. A user named User1 reports that App1 does not appear in the My organization AppSource. App1 appears in the My organization AppSource for your account.

You need to ensure that User1 sees App1 from the My organization AppSource. What should you do?`,options:{type:`single`,answers:{A:`From the app workspace, click Update app, configure the Content settings, and then click Update app.`,B:`From the app workspace settings, add a member.`,C:`From the app workspace, click Update app, configure the Access setting, and then click Update app.`,D:`From the app workspace, share the dashboard.`}},answer:`C`,alert:``,explanation:`Who can see and install an app is defined in the app's Access (Audience/Permissions) settings. Updating the app and adding User1 (or a group that contains User1, or the entire organization) to the access list makes App1 available to User1 in the apps catalog.`,incorrects_explanation:`• A: Content settings control which reports and dashboards are included in the app, not who can access it.
• B: Adding User1 as a workspace member grants access to the workspace content, which is more permission than needed and is not how app access is granted.
• D: Sharing a single dashboard does not grant access to the app.`,referencies:`Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps)`},304:{question:`You plan to embed multiple visualizations in a public website. Your Power BI infrastructure contains the visualizations configured as shown in the following table.

image/PL-300/PL-300-options-304.png

Which two visualizations can you embed into the website? Each correct answer presents a complete solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Visual1`,B:`Visual2`,C:`Visual3`,D:`Visual4`,E:`Visual5`}},answer:[`B`,`D`],alert:``,explanation:`Publish to web (public embedding) has several limitations: it is not supported for reports that use row-level security, reports that use a live connection to on-premises Analysis Services, or reports shared with you that you cannot edit.

Visual2 uses a dataset stored in OneDrive for Business and Visual4 is a custom visual; both are supported by Publish to web, so they can be embedded.`,incorrects_explanation:`• A: Visual1 uses RLS; Publish to web is not supported for reports with RLS.
• C: Visual3 is in a report shared with you; you need edit permissions on a report to use Publish to web.
• E: Visual5 uses a live connection to on-premises SSAS, which Publish to web does not support.`,referencies:`Microsoft Learn – Publish to web from Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-publish-to-web)`},305:{question:`You have a Power BI dashboard that displays different visualizations of company sales. You enable Q&A on the dashboard. You need to provide users with sample questions that they can ask when using Q&A.

Which settings should you modify from the Power BI Settings?`,options:{type:`single`,answers:{A:`Subscriptions`,B:`Dashboards`,C:`Datasets`,D:`Workbooks`}},answer:`C`,alert:`In the current interface "datasets" are called "semantic models", and the suggested questions can also be configured from Q&A setup in Power BI Desktop.`,explanation:`Q&A works on the underlying dataset (semantic model). Featured questions that are suggested to users are configured in the dataset settings (Settings > Datasets/Semantic models > Featured Q&A questions).`,incorrects_explanation:`• A: Subscriptions manage scheduled email delivery.
• B: Dashboard settings control the dashboard itself (e.g. enabling Q&A, tile flow) but not the suggested questions.
• D: Workbooks settings apply to Excel workbooks, not to Q&A.`,referencies:`Microsoft Learn – Intro to Q&A tooling to train Power BI Q&A (https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-tooling-intro)`},306:{question:`You have an app workspace named Retail Analysis in the Power BI service. You need to manage the members that have access to the app workspace.

What should you do?`,options:{type:`single`,answers:{A:`From the Power BI Admin portal, click Usage metrics.`,B:`From the Office 365 Admin center, click Users.`,C:`From the Office 365 Admin center, click Groups.`,D:`From the Power BI Admin portal, click Tenant settings.`}},answer:`C`,alert:`The answer corresponds to the classic workspaces based on Office 365 groups; in current workspaces access is managed from "Manage access" in the workspace itself.`,explanation:`Classic app workspaces were backed by an Office 365 (Microsoft 365) group, so membership was managed by editing the group's members in the Office 365 Admin center (Groups).

In current (new) workspaces, access is managed directly from the workspace Manage access pane, where you can add users or groups to roles.`,incorrects_explanation:`• A: Usage metrics shows adoption statistics; it does not manage access.
• B: Users manages individual accounts and licenses, not workspace membership.
• D: Tenant settings configure tenant-wide features, not the members of a workspace.`,referencies:`Microsoft Learn – Give users access to workspaces (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-give-access-new-workspaces)`},307:{question:`You plan to use Power BI Desktop optimized for Power BI Report Server to create a report. The report will be published to Power BI Report Server. You need to ensure that all the visualizations in the report can be consumed by users.

Which two types of visualizations should you exclude from the report? Each correct answer presents part of the solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Funnel charts`,B:`Custom visuals`,C:`Bubble maps`,D:`Breadcrumbs`,E:`R visuals`}},answer:[`D`,`E`],alert:`Old and ambiguous question: support for visuals in Power BI Report Server has changed between versions and the current documentation does not mention "breadcrumbs". D and E are kept as the expected answer.`,explanation:`Power BI Report Server supports only a subset of the visuals available in the Power BI service. R visuals have historically not been supported in reports published to Power BI Report Server, so they must be excluded.

The expected answer also excludes breadcrumbs, a navigation element that is not available in Power BI Report Server reports. Funnel charts, bubble maps (with internet access to Bing Maps) and custom visuals imported from .pbiviz files are supported.`,incorrects_explanation:`• A: Funnel charts are a standard core visual supported in Power BI Report Server.
• B: Custom (Power BI) visuals are supported in Power BI Report Server.
• C: Bubble maps are supported when the server can reach Bing Maps.`,referencies:`Microsoft Learn – Compare Power BI Report Server and the Power BI service (https://learn.microsoft.com/en-us/power-bi/report-server/compare-report-server-service)`},308:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have a Microsoft Excel workbook that is saved to Microsoft SharePoint Online. The workbook contains several Power View sheets. You need to recreate the Power View sheets as reports in the Power BI service.

Solution: Copy the workbook to Microsoft OneDrive for Business. From Excel, click Publish to Power BI, and then click Upload.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Publish to Power BI > Upload keeps the workbook as an Excel item that is viewed in Excel for the web inside Power BI; Power View sheets are not converted into Power BI reports.

To recreate Power View sheets as Power BI reports, import the workbook (e.g. File > Import > Power Query, Power Pivot, Power View in Power BI Desktop, or import it into the service), which converts the data model and Power View sheets into a Power BI report.`,incorrects_explanation:`• A: Uploading only shows the original workbook; it does not create native Power BI reports.`,referencies:`Microsoft Learn – Import Excel workbooks into Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-import-excel-workbooks)`},309:{question:`You have a Power BI model that contains a table named Sales. Sales has the following three measures:

• A measure named Total Sales Last Year that displays the sales from the previous calendar year. The current value is 32.89 million.
• A measure named Total Sales This Year that displays the sales from the current calendar year. The current value is 11.69 million.
• A measure named Total Sales Difference that uses a DAX formula of [Sales Last Year] - [Sales This Year].

You need to create the following visualization.

image/PL-300/PL-300-options-309-1.png

How should you configure the visualization? To answer, drag the appropriate measures to the correct fields. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.

NOTE: Each correct selection is worth one point.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-309-2.png`,answers:{1:`Total Sales Difference`,2:`Total Sales Last Year`,3:`Total Sales This Year`}},answer:{Value:`3`,"Maximum value":`2`,"Target value":`2`},alert:`The exhibit does not make it possible to tell with certainty whether there is a target line; Total Sales Last Year is kept as the maximum value and the target, which is the expected answer.`,explanation:`The gauge shows 11.69M as the filled value, which is Total Sales This Year, so it goes in Value.

The arc ends at 32.89M (Total Sales Last Year), so this measure is the Maximum value. The marker at the end of the arc is the target line, also at 32.89M, so Total Sales Last Year is also the Target value.

Total Sales Difference is not used.`,incorrects_explanation:``,referencies:`Microsoft Learn – Radial gauge charts in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-radial-gauge-charts)`},310:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have a Power BI model that contains two tables named Sales and Date. Sales contains four columns named TotalCost, DueDate, ShipDate, and OrderDate. Date contains one column named Date. The tables have the following relationships:

• Sales[DueDate] and Date[Date]
• Sales[ShipDate] and Date[Date]
• Sales[OrderDate] and Date[Date]

The active relationship is on Sales[DueDate]. You need to create measures to count the number of orders by ShipDate and the orders by OrderDate. You must meet the goal without duplicating data or loading additional data.

Solution: You create measures that use the CALCULATE, COUNT, and USERELATIONSHIP DAX functions.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`USERELATIONSHIP activates an inactive relationship for the duration of a CALCULATE, so each measure counts orders using the desired date column without duplicating the Date table:

Orders by Ship Date =
CALCULATE (
    COUNT ( Sales[ShipDate] ),
    USERELATIONSHIP ( Sales[ShipDate], 'Date'[Date] )
)
Orders by Order Date =
CALCULATE (
    COUNT ( Sales[OrderDate] ),
    USERELATIONSHIP ( Sales[OrderDate], 'Date'[Date] )
)`,incorrects_explanation:`• B: CALCULATE + USERELATIONSHIP is the standard pattern for using inactive relationships, so the solution does meet the goal.`,referencies:`Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/en-us/dax/userelationship-function-dax)
Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive)`},311:{question:`You plan to develop a Power BI report that has a bar chart to display the number of customers by location. You have a table named Customer that has the following columns:

• Customer ID
• CustomerName
• Address
• City
• ProvState
• Country

You need to allow users to drill down by location. The report will display the number of customers by Country, and drill down to ProvState, and then to City.

How should you configure the drill down in the bar chart?`,options:{type:`single`,answers:{A:`In the Value field, add Country. In the Legend field, add ProvState at the top, followed by City.`,B:`In the Legend field, add Country. In the Axis field, add ProvState at the top, followed by City.`,C:`In the Axis field, add Country at the top, followed by ProvState, and then City.`,D:`In the Value field, add Country at the top, followed by ProvState, and then City.`}},answer:`C`,alert:``,explanation:`Drill down in a bar chart works on the category axis. Adding Country, ProvState and City (in that order) to the Axis (Y-axis) well creates the hierarchy Country > ProvState > City. The Value well holds the count of customers (e.g. Count of Customer ID).`,incorrects_explanation:`• A: The Value well is for numeric values, and the Legend does not create the drill-down path.
• B: Country in the Legend splits bars by color; it does not become the top level of the drill-down hierarchy.
• D: Categorical location fields cannot form a hierarchy in the Value well.`,referencies:`Microsoft Learn – Drill mode in a visual in Power BI (https://learn.microsoft.com/en-us/power-bi/consumer/end-user-drill)`},312:{question:`You maintain a Power BI workspace that contains a supplier quality dashboard. The dashboard contains 10 card visuals, two map visuals and five bar chart visuals. The dashboard mobile layout is shown in the exhibit.

image/PL-300/PL-300-options-312.png

You need to modify the dashboard mobile layout to meet the following requirements:

• Only show single-value visuals.
• Minimize scrolling.

What should you do?`,options:{type:`single`,answers:{A:`Remove the card visuals. Increase the size of the map and bar chart visuals.`,B:`Decrease the size of the map and bar chart visuals. Move all the card visuals to the top of the layout.`,C:`Move the bar chart visuals to the top of the layout. Remove the map visuals. Decrease the size of the card visuals.`,D:`Decrease the size of the card visuals. Remove the map and bar chart visuals.`}},answer:`D`,alert:``,explanation:`Cards are the single-value visuals, so the map and bar chart tiles must be removed (unpinned) from the mobile layout. Making the 10 card tiles smaller fits more of them on the screen and minimizes scrolling.`,incorrects_explanation:`• A: Removes the single-value visuals and keeps the multi-value visuals.
• B: Keeps the map and bar chart visuals.
• C: Keeps the bar chart visuals.`,referencies:`Microsoft Learn – Create a phone view of a dashboard in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/service-create-dashboard-mobile-phone-view)`},313:{question:`You have a Power BI report. The report contains a visual that shows gross sales by date. The visual has anomaly detection enabled. No anomalies are detected.

You need to increase the likelihood that anomaly detection will identify anomalies in the report. What should you do?`,options:{type:`single`,answers:{A:`Add a data field to the Secondary values field well.`,B:`Increase the Sensitivity setting.`,C:`Increase the Expected range transparency setting.`,D:`Add a data field to the Legend field well.`}},answer:`B`,alert:``,explanation:`The Sensitivity setting controls how tight the expected range is. Increasing sensitivity narrows the range, so smaller deviations are flagged as anomalies.`,incorrects_explanation:`• A: Anomaly detection is not supported when the line chart has secondary values; it does not increase detection.
• C: Expected range transparency is only a formatting option for the shaded band.
• D: Anomaly detection is not supported when a field is in the Legend well.`,referencies:`Microsoft Learn – Anomaly detection (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-anomaly-detection)`},314:{question:`You have a Power BI report that contains three pages named Page1, Page2, and Page3. All the pages have the same slicers. You need to ensure that all the filters applied to Page1 apply to Page1 and Page3 only.

What should you do?`,options:{type:`single`,answers:{A:`Sync the slicers on Page1 and Page3.`,B:`On each page, modify the interactions of the slicer.`,C:`Enable visibility of the slicers on Page1 and Page3. Disable visibility of the slicer on Page2.`}},answer:`A`,alert:``,explanation:`The Sync slicers pane lets you choose, per page, whether a slicer's selection is synchronized. Selecting Sync for Page1 and Page3 only applies the Page1 selections to Page3 while Page2 stays independent.`,incorrects_explanation:`• B: Edit interactions controls how visuals filter each other on the same page, not across pages.
• C: Visibility only shows or hides the slicer; a hidden synced slicer still filters, and an unsynced visible one does not.`,referencies:`Microsoft Learn – Slicers in Power BI – Sync and use slicers on other pages (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-slicers#sync-and-use-slicers-on-other-pages)`},315:{question:`You have a Power BI workspace named Inventory that contains a dataset, a report, and a dashboard. You need to add an additional tile to the dashboard. The tile must show inventory by location. This information is NOT visualized in the report. The solution must minimize the impact on the report.

Which two actions should you perform? Each correct answer presents part of the solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Use quick insights on the dashboard.`,B:`Hide the report page.`,C:`Ask a question by using Q&A.`,D:`Add the visual to the report.`,E:`Pin the visual to the dashboard.`}},answer:[`C`,`E`],alert:``,explanation:`Q&A on the dashboard creates a visual directly from the dataset (e.g. "inventory by location") without modifying the report. The resulting visual is then pinned to the dashboard as a new tile.`,incorrects_explanation:`• A: Quick insights generates automatic insights; it does not create a specific requested visual.
• B: Hiding a report page does not add a tile.
• D: Adding the visual to the report changes the report, which the solution must avoid.`,referencies:`Microsoft Learn – Create a visual with Q&A and pin it to a dashboard (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-visualization-introduction-to-q-and-a)`},316:{question:`For the sales department at your company, you publish a Power BI report that imports data from a Microsoft Excel file located in a Microsoft SharePoint folder. The data model contains several measures.

You need to create a Power BI report from the existing data. The solution must minimize development effort.

Which type of data source should you use?`,options:{type:`single`,answers:{A:`a SharePoint folder`,B:`Power BI dataflows`,C:`an Excel workbook`,D:`Power BI dataset`}},answer:`D`,alert:``,explanation:`Publishing the original report created a dataset (semantic model) in the service that contains the data, relationships and measures. Connecting a new report to that Power BI dataset reuses all of it, so no model needs to be rebuilt.`,incorrects_explanation:`• A: Connecting to the SharePoint folder requires rebuilding the model and measures.
• B: Dataflows only reuse data preparation; the model and measures would still have to be recreated.
• C: Connecting to the Excel workbook again requires recreating the model and measures.`,referencies:`Microsoft Learn – Connect to semantic models in the Power BI service from Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-report-lifecycle-datasets)`},317:{question:`You import two Microsoft Excel tables named Customer and Address into Power Query. Customer contains the following columns:

• Customer ID
• Customer Name
• Phone
• Email Address
• Address ID

Address contains the following columns:

• Address ID
• Address Line 1
• Address Line 2
• City
• State/Region
• Country
• Postal Code

Each Customer ID represents a unique customer in the Customer table. Each Address ID represents a unique address in the Address table.

You need to create a query that has one row per customer. Each row must contain City, State/Region, and Country for each customer.

What should you do?`,options:{type:`single`,answers:{A:`Append the Customer and Address tables.`,B:`Transpose the Customer and Address tables.`,C:`Group the Customer and Address tables by the Address ID column.`,D:`Merge the Customer and Address tables.`}},answer:`D`,alert:``,explanation:`Merge queries performs a join. Merging Customer (left outer join) with Address on Address ID and expanding City, State/Region and Country adds the address columns to each customer row, keeping one row per customer.`,incorrects_explanation:`• A: Append stacks rows of tables with similar structure; it does not add columns.
• B: Transpose swaps rows and columns of a single table.
• C: Group by aggregates rows; it does not bring the address columns into the customer rows.`,referencies:`Microsoft Learn – Merge queries overview (https://learn.microsoft.com/en-us/power-query/merge-queries-overview)`},318:{question:`You have a folder that contains 100 CSV files. You need to make the file metadata available as a single dataset by using Power BI. The solution must NOT store the data of the CSV files.

Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.

NOTE: More than one order of answer choices is correct. You will receive credit for any of the correct orders you select.

(The answer area image could not be extracted from the source PDF.)`,options:{type:`sortable`,answers:{1:`From Power BI Desktop, select Get Data, and then select Folder.`,2:`From Power Query Editor, expand the Attributes column.`,3:`From Power Query Editor, remove the Content column.`}},answer:[`1`,`3`,`2`],alert:``,explanation:`The Folder connector returns one row per file with its metadata (Name, Extension, Date accessed/modified/created, Folder Path), a Content column with the file binary and an Attributes record column.

• Connect with Get Data > Folder (do not combine the files).
• Remove the Content column so the file data is not loaded.
• Expand the Attributes column to expose additional metadata such as Size.

Removing Content and expanding Attributes can be done in either order, which is why more than one order is accepted.`,incorrects_explanation:``,referencies:`Microsoft Learn – Folder connector (https://learn.microsoft.com/en-us/power-query/connectors/folder)
Microsoft Learn – Work with a List, Record, or Table structured column (https://learn.microsoft.com/en-us/power-query/work-with-structured-column)`},319:{question:`You are creating a Power BI model and report. You have a single table in a data model named Product. Product contains the following fields:

• ID
• Name
• Color
• Category
• Total Sales

You need to create a calculated table that shows only the top eight products based on the highest value in Total Sales.

How should you complete the DAX expression? To answer, drag the appropriate values to the correct targets. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.

Top 8 Products =
[Target 1] ( 8, 'Product', 'Product'[Total Sales], [Target 2] )

(The answer area image could not be extracted from the source PDF.)`,options:{type:`draggable`,answers:{1:`DESC`,2:`TOPN`}},answer:{"Target 1":`2`,"Target 2":`1`},alert:``,explanation:`TOPN returns the top N rows of a table ordered by an expression. DESC returns the rows with the highest values:

Top 8 Products =
TOPN ( 8, 'Product', 'Product'[Total Sales], DESC )

ASC would return the eight products with the lowest sales. Note that TOPN can return more than eight rows if there are ties at the eighth position.`,incorrects_explanation:``,referencies:`Microsoft Learn – TOPN function (DAX) (https://learn.microsoft.com/en-us/dax/topn-function-dax)`},320:{question:`You have a Power BI report for the marketing department. The report reports on web traffic to a blog and contains data from the following tables.

image/PL-300/PL-300-options-320-1.png

There is a one-to-many relationship from Posts to Traffic that uses the URL and URL Visited columns. The report contains the visuals shown in the following table.

image/PL-300/PL-300-options-320-2.png

The dataset takes a long time to refresh. You need to modify the Posts and Traffic queries to reduce load times.

Which two actions will reduce the load times? Each correct answer presents part of the solution. NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Remove the rows in Traffic in which Traffic[Referring URL] does not start with "/".`,B:`Remove the rows in Posts in which Posts[Publish Date] is in the last seven days.`,C:`Remove Traffic[IP Address], Traffic[Browser Agent], and Traffic[Referring URL].`,D:`Remove Posts[Full Text] and Posts[Summary].`,E:`Remove the rows in Traffic in which Traffic[URL Visited] does not contain "blog".`}},answer:[`D`,`E`],alert:``,explanation:`Load time is reduced by importing less data: fewer columns and fewer rows, as long as no visual is affected.

D: Posts[Full Text] and Posts[Summary] are not used by any visual and are long text columns, so removing them noticeably reduces the data loaded.

E: Every Traffic-based visual either filters on Traffic[URL Visited] containing "blog" or relates Traffic to Posts (blog post URLs). Traffic rows for non-blog pages of the website are never used, so filtering them out shrinks the largest table without changing any visual.`,incorrects_explanation:`• A: The "Top 10 external referrals" visual needs rows whose Referring URL does NOT start with "/"; removing those rows would empty that visual.
• B: The "Top 10 blog posts from the last seven days" visual needs recently published posts; removing them changes the report.
• C: Traffic[Referring URL] is used by the "Top 10 external referrals" visual, so it cannot be removed.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},321:{question:`You have a Power BI report for the procurement department. The report contains data from the following tables.

image/PL-300/PL-300-options-321-1.png

There is a one-to-many relationship from Suppliers to LineItems that uses the ID and Supplier ID columns. The report contains the visuals shown in the following table.

image/PL-300/PL-300-options-321-2.png

You need to minimize the size of the dataset without affecting the visuals. What should you do?`,options:{type:`single`,answers:{A:`Remove the rows from LineItems where LineItems[Invoice Date] is before the beginning of last month.`,B:`Merge Suppliers and LineItems.`,C:`Group LineItems by LineItems[Invoice ID] and LineItems[Invoice Date] with a sum of LineItems[Price].`,D:`Remove the LineItems[Description] column.`}},answer:`D`,alert:``,explanation:`The visuals use Suppliers[ID], Suppliers[Name], Suppliers[Country], LineItems[Invoice ID], LineItems[Price] and LineItems[Invoice Date] (as a filter). LineItems[Description] is not used anywhere.

Description is a high-cardinality text column in a table of about 1 billion rows, so removing it significantly reduces the model size without affecting any visual.`,incorrects_explanation:`• A: The supplier usage and spend-by-country visuals have no date filter and need all historical rows.
• B: Merging repeats supplier attributes on every line item (denormalization), which typically increases the size of a 1-billion-row table.
• C: Grouping only by Invoice ID and Invoice Date drops LineItems[Supplier ID], breaking the relationship to Suppliers and the supplier visuals.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},322:{question:`You have a Microsoft Excel spreadsheet named Excel1 that contains survey results.

You have a Power BI dashboard named DashboardA that has Q&A enabled.

You need to ensure that users who can access DashboardA can ask questions based on the contents of Excel1 and pin visuals based on their queries to DashboardA. The solution must minimize development time.

Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.

(The list of actions was not available in the source document.)`,options:{type:`sortable`,answers:{1:`From Excel, format the data in Excel1 as a table.`,2:`From powerbi.com, add a tile for the Excel1 dataset to DashboardA.`,3:`From powerbi.com, import Excel1 as a dataset.`}},answer:[`1`,`3`,`2`],alert:``,explanation:`Q&A needs a dataset (semantic model), not just a workbook. Formatting the range as an Excel table lets Power BI detect the rows and headers correctly when importing.

Importing the workbook from powerbi.com creates a dataset that Q&A can query.

Dashboard Q&A only uses the datasets that have at least one tile pinned to the dashboard, so adding a tile based on the Excel1 dataset makes its data available to Q&A on DashboardA.`,incorrects_explanation:``,referencies:`Microsoft Learn – Get data from Excel workbook files (https://learn.microsoft.com/en-us/power-bi/connect-data/service-excel-workbook-files)
Microsoft Learn – Q&A for Power BI business users (https://learn.microsoft.com/en-us/power-bi/consumer/end-user-q-and-a)`},323:{question:`You have a Power BI query named Sales that imports the columns shown in the following table.

image/PL-300/PL-300-options-323.png

Users only use the date part of the Sales[Sale_Date] field. Only rows with a Status of Finished are used in analysis.

You need to reduce the load times of the query without affecting the analysis.

Which two actions achieve this goal? Each correct answer presents a complete solution. NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Remove the rows in which Sales[Status] has a value of Canceled.`,B:`Change the data type of Sales[Delivery_Time] to Integer.`,C:`Remove Sales[Canceled_Date].`,D:`Split Sales[Sale_Date] into separate date and time columns.`,E:`Remove Sales[Sale_Date].`}},answer:[`A`,`C`],alert:`The original gave A and D. Splitting Sale_Date into date and time does not by itself reduce the data loaded (it adds a column and a step), while removing Canceled_Date (a column that only has values for canceled sales, which are not analyzed) does; therefore the answer is A and C.`,explanation:`A: Only Finished rows are analysed and Status contains only Finished or Canceled, so filtering out Canceled rows reduces the number of rows loaded without affecting the analysis.

C: Canceled_Date only has values for canceled sales, which are never analysed. The column is useless for the analysis, so removing it reduces the data loaded.

Each action alone reduces the volume of imported data, so each is a complete solution.`,incorrects_explanation:`• B: Delivery_Time holds decimal hours (e.g. 51.52); converting it to Integer loses information and does not reduce the load.
• D: Splitting the column adds a transformation step and produces two columns; by itself it does not reduce what is loaded (you would also have to remove the time column), so it is not a complete solution.
• E: The date part of Sale_Date is used in the analysis, so the column cannot be removed.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},324:{question:`You are creating a Power BI model that contains a table named Store. Store contains the following fields: City, State/Province, and Country (among others).

You plan to create a map visual that will show store locations and provide the ability to drill down from Country to State/Province to City.

What should you do to ensure that the locations are mapped properly?`,options:{type:`single`,answers:{A:`Set the data category of City, State/Province, and Country.`,B:`Set Summarization for City, State/Province, and Country to Don't summarize.`,C:`Change the data type of City, State/Province, and Country.`,D:`Create a calculated column that concatenates the values in City, State/Province, and Country.`}},answer:`A`,alert:``,explanation:`Setting the data category (City, State or Province, Country/Region) tells Power BI how to geocode each column, which removes ambiguity (for example, a city name that exists in several countries) and maps the locations correctly.

With each level categorized, the three columns can be used as a Country > State/Province > City hierarchy in the map visual for drill-down.`,incorrects_explanation:`• B: Text columns are not summarized anyway; summarization does not affect geocoding.
• C: Location names must stay as Text; changing the data type does not help geocoding.
• D: A single concatenated column could improve geocoding precision but removes the separate levels needed for drill-down.`,referencies:`Microsoft Learn – Specify data categories in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-data-categorization)
Microsoft Learn – Tips and tricks for Power BI map visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-map-tips-and-tricks)`},325:{question:`You are creating a sales report in Power BI for the NorthWest region sales territory of your company. Data will come from a view in a Microsoft SQL Server database. A sample of the data is shown in the following table.

image/PL-300/PL-300-options-325.png

The report will facilitate the following analysis:

• The count of orders and the sum of total sales by Order Date
• The count of customers who placed an order
• The average quantity per order

You need to reduce data refresh times and report query times.

Which two actions should you perform? Each correct answer presents part of the solution. NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Filter the data to only the NorthWest region sales territory.`,B:`Remove the CustomerKey and ProductKey columns.`,C:`Remove the TaxAmt and Freight columns.`,D:`Set the data type for SalesOrderNumber to Decimal Number.`}},answer:[`A`,`C`],alert:``,explanation:`A: The report is only for the NorthWest territory, so filtering rows at the source (the filter folds to SQL Server) loads far fewer rows, speeding up refresh and queries.

C: TaxAmt and Freight are not needed for any of the required analyses (order count, sales amount, customer count, average quantity), so removing them reduces model size.`,incorrects_explanation:`• B: CustomerKey is needed to count the customers who placed an order.
• D: SalesOrderNumber is an alphanumeric identifier (e.g. SO43697) and cannot be converted to a decimal number; it would not help performance.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Query folding guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/power-query-folding)`},326:{question:`You have a dataset that has the permissions shown in the following exhibit.

image/PL-300/PL-300-options-326-1.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic. NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-326-2.png`,answers:{"Users in the finance group can [answer choice] the dataset.":{1:`assign sensitivity labels to`,2:`use Analyze in Excel with`,3:`delete`},"Users in the corp group can [answer choice] the dataset.":{1:`grant the Build permission for`,2:`grant the Read permission for`,3:`remove a table from`}}},answer:{"Users in the finance group can [answer choice] the dataset.":`2`,"Users in the corp group can [answer choice] the dataset.":`1`},alert:`The image of the solution could not be extracted; the answer is based on the original explanation. The option "grant the Read permission" would also be technically possible, but what sets the corp group apart (Reshare + Build) is granting Build.`,explanation:`finance has Read and Build. Build permission lets users create content on the dataset, including using Analyze in Excel. Deleting the dataset or applying sensitivity labels requires Write (owner/workspace edit) permissions.

corp has Read, Reshare and Build. Reshare lets a user share the dataset with others, granting up to the permissions they themselves hold, so corp users can grant Build. Removing a table from the dataset requires Write permission, which corp does not have.`,incorrects_explanation:``,referencies:`Microsoft Learn – Semantic model permissions (https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-permissions)
Microsoft Learn – Build permission for shared semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-build-permissions)`},327:{question:`You are profiling data by using Power Query Editor. You have a table that contains a column named column1. Column statistics and Value distribution for column1 are shown in the following exhibit.

image/PL-300/PL-300-options-327-1.png

Use the drop-down menus to complete each statement:`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"There [answer choice] only once.":{1:`are 20 values that occur`,2:`are 365 values that occur`,3:`are 277,329 values that occur`,4:`is one value that occurs`},"The Pear, Flowering species is found more often in column1 than the [answer choice] species.":{1:`Ash, Green`,2:`Crabapple, Flowering`,3:`Elm, American`,4:`Spruce, Blue`}},answer_image:`image/PL-300/PL-300-options-327-2.png`},answer:{"There [answer choice] only once.":`1`,"The Pear, Flowering species is found more often in column1 than the [answer choice] species.":`3`},alert:``,explanation:`In Column statistics, Unique is the number of values that appear exactly once (20), while Distinct is the number of different values (365) and Count is the total number of rows (277,329).

In Value distribution, bar length is the frequency. The Pear, Flowering bar is longer than Elm, American, but shorter than Ash, Green, Crabapple, Flowering and Spruce, Blue.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},328:{question:`You have a Microsoft Excel workbook that contains two sheets named Sheet1 and Sheet2. Sheet1 contains the following table named Table1.

image/PL-300/PL-300-options-328-1.png

Sheet2 contains the following table named Table2.

image/PL-300/PL-300-options-328-2.png

You need to use Power Query Editor to combine the products from Table1 and Table2 into the following table that has one column containing no duplicate values.

image/PL-300/PL-300-options-328-3.png

Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-328-4.png`,answers:{1:`From Power BI Desktop, import the data from Excel, and select Table1 and Table2.`,2:`From Power Query Editor, select Table1, and then select Remove duplicates.`,3:`From Power Query Editor, merge Table1 and Table2.`,4:`From Power Query Editor, remove errors from the table.`,5:`From Power Query Editor, append Table2 to Table1.`}},answer:[`1`,`5`,`2`],alert:``,explanation:`First import both tables from the workbook. Append (not Merge) stacks the rows of Table2 under Table1, producing a single Products column with all values from both tables.

Values such as abc and mno exist in both tables, so finally Remove duplicates on the appended table leaves each product once.`,incorrects_explanation:``,referencies:`Microsoft Learn – Append queries (https://learn.microsoft.com/en-us/power-query/append-queries)
Microsoft Learn – Working with duplicate values (https://learn.microsoft.com/en-us/power-query/working-with-duplicates)`},329:{question:`You plan to create the Power BI model shown in the exhibit (Customer, Date, Sales, and SalesAggregate tables).

The data has the following refresh requirements:

• Customer must be refreshed daily.
• Date must be refreshed once every three years.
• Sales must be refreshed in near real time.
• SalesAggregate must be refreshed once per week.

You need to select the storage modes for the tables. The solution must meet the refresh requirements and provide the best query performance. (The exhibit and the full list of requirements were not available in the source document.)`,options:{type:`hotspot`,subtype:`table`,answers:{Customer:{1:`DirectQuery`,2:`Dual`,3:`Import`},Date:{1:`DirectQuery`,2:`Dual`,3:`Import`},Sales:{1:`DirectQuery`,2:`Dual`,3:`Import`},SalesAggregate:{1:`DirectQuery`,2:`Dual`,3:`Import`}}},answer:{Customer:`2`,Date:`2`,Sales:`1`,SalesAggregate:`3`},alert:``,explanation:`Sales: near-real-time data requires DirectQuery.

SalesAggregate: a weekly-refreshed aggregation table should be Import so it is cached in memory and answers aggregated queries quickly.

Customer and Date: dimension tables related to both a DirectQuery fact table and an Import table should be Dual. Power BI then uses the cached copy when querying the Import table and acts as DirectQuery when joining to Sales, avoiding limited (cross-source-group) relationships.`,incorrects_explanation:``,referencies:`Microsoft Learn – Manage storage mode in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode)
Microsoft Learn – User-defined aggregations (https://learn.microsoft.com/en-us/power-bi/transform-model/aggregations-advanced)`},330:{question:`You are building a Power BI report that uses data from an Azure SQL database named erp1. You import the following tables.

image/PL-300/PL-300-options-330.png

You need to perform the following analyses:

• Orders sold over time that include a measure of the total order value
• Orders by attributes of products sold

The solution must minimize update times when interacting with visuals in the report. What should you do first?`,options:{type:`single`,answers:{A:`From Power Query, merge the Orders query and the Order Line Items query.`,B:`Calculate the count of orders per product by using a DAX function.`,C:`Create a calculated column that adds a list of product categories to the Orders table by using a DAX function.`,D:`From Power Query, merge the Order Line Items query and the Products query.`}},answer:`A`,alert:`The original gave D (merge Order Line Items with Products). According to the star schema guidance, Products must remain a dimension, and what is needed is to integrate the header (Orders) into the line table to obtain a single fact table; therefore the answer is A.`,explanation:`Orders (header) and Order Line Items (detail) form a header/detail pair of fact tables. Star schema guidance recommends integrating the header columns (such as order date) into the line-level table, creating a single fact table at line grain.

The resulting fact table relates directly to the Products and Date dimensions, so both "orders over time with total order value" and "orders by product attributes" are answered with simple one-hop filters, giving faster visual interactions than filtering across a header–detail chain.`,incorrects_explanation:`• B: A DAX calculation does not fix the model design and does not provide order value over time.
• C: A list of categories stored on Orders cannot be used to filter by product attributes and only adds size.
• D: Products is a dimension and should remain a separate table in a star schema; merging it into the fact table increases its size and does not solve the header/detail issue (Orders still sits on another table).`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},331:{question:`You have a Power BI report hosted on powerbi.com that displays expenses by department for department managers. The report contains a line chart that shows expenses by month.

You need to enable users to choose between viewing the report as a line chart or a column chart. The solution must minimize development and maintenance effort.

What should you do?`,options:{type:`single`,answers:{A:`Add a column chart, a bookmark, and a button for users to choose a visual.`,B:`Create a mobile report that contains a column chart.`,C:`Create a separate report page for users to view the column chart.`,D:`Enable report readers to personalize visuals.`}},answer:`D`,alert:``,explanation:`Personalize visuals is a report setting that lets consumers change a visual in reading view, including its visualization type (line to column), without edit permissions. It requires only enabling one setting, so development and maintenance effort is minimal.`,incorrects_explanation:`• A: Works, but requires an extra visual, bookmarks, buttons and the selection pane, which adds development and maintenance effort.
• B: A mobile layout does not let desktop/web users switch the chart type.
• C: A duplicate page must be maintained in parallel with the original page.`,referencies:`Microsoft Learn – Let users personalize visuals in a report (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-personalize-visuals)`},332:{question:`You need to create a Power BI report. The first page of the report must contain the following two views:

• Sales By Postal Code
• Sales by Month

Both views must display a slicer to select a value for a field named Chain. The Sales By Postal Code view must display a map visual as shown in the following exhibit. (The exhibit and the rest of the requirements were not available in the source document; the users switch between the two views on the same page, and the Chain selection must be kept when switching.)

How should you configure the bookmarks? To answer, select the appropriate options in the answer area.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-332.png`,answers:{"Minimum number of bookmarks":{1:`1`,2:`2`,3:`3`,4:`4`},Property:{1:`Data`,2:`Display`,3:`Current page`}}},answer:{"Minimum number of bookmarks":`2`,Property:`2`},alert:`The original answer ("MAP") does not match the answer area, which asks for the minimum number of bookmarks and the property. The usual solution is 2 bookmarks with the Display property (clearing Data so that the selection of the Chain slicer is not lost). Part of the question text could not be extracted, so confidence is low.`,explanation:`One bookmark is needed per view: one that shows the map (Sales By Postal Code) and hides the monthly visual, and one that does the opposite. Buttons on the page switch between the two bookmarks, so the minimum is 2.

The bookmarks must only capture the Display property (visibility of the visuals in the Selection pane). The Data property must be cleared so that applying a bookmark does not reset the Chain slicer selection; Current page is not needed because both views are on the same page.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create page and bookmark navigators / bookmarks in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-bookmarks)`},333:{question:`You have a Power BI workspace that contains several reports. You need to provide a user with the ability to create a dashboard that will use the visuals from the reports.

What should you do?`,options:{type:`single`,answers:{A:`Grant the Read permission for the datasets to the user.`,B:`Add the user as a Viewer of the workspace.`,C:`Share the reports with the user.`,D:`Create a row-level security (RLS) role and add the user to the role.`,E:`Add the user as a member of the workspace.`}},answer:`E`,alert:``,explanation:`Creating a dashboard and pinning visuals from the reports requires edit rights on the reports and the ability to create content in the workspace. These are granted by the Contributor, Member and Admin workspace roles; among the options, only Member provides them.`,incorrects_explanation:`• A: Read permission on the datasets only allows viewing content built on them.
• B: Viewers can only view and interact with content; they cannot create dashboards or pin tiles.
• C: Sharing gives read access; users with only shared access cannot pin visuals from the report to a dashboard.
• D: RLS restricts which rows a user can see; it does not grant content-creation permissions.`,referencies:`Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},334:{question:`You have a Power BI report named Orders that supports the following analysis:

• Total sales over time
• The count of orders over time
• New and repeat customer counts

The data model size is nearing the limit for a dataset in shared capacity. The model view for the dataset is shown in the following exhibit. (Only part of the exhibit was available in the source document.)

image/PL-300/PL-300-options-334-1.png

For each of the following statements, select Yes if the statement is true. Otherwise, select No.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-334-2.png`,answers:{1:`Summarizing Orders by the CustomerID, OrderID, and OrderDate columns will reduce the model size while still supporting the current analysis.`,2:`Removing the CustomerID column from Orders will reduce the model size while still supporting the current analysis.`,3:`Removing the UnitPrice and Discount columns from Orders will reduce the model size while still supporting the current analysis.`}},answer:{1:!0,2:!1,3:!1},alert:`The exhibit of the model could not be extracted in full; the answer assumes that sales are calculated from Quantity, UnitPrice and Discount.`,explanation:`Yes: Grouping the line-level Orders table by CustomerID, OrderID and OrderDate (with an aggregated sales amount) gives one row per order. Sales over time, order counts and new/repeat customer counts can all still be calculated, and the row count drops.

No: CustomerID is required to relate orders to customers and to count new and repeat customers.

No: UnitPrice and Discount are needed to calculate the sales amount (e.g. Quantity × UnitPrice × (1 − Discount)), so removing them breaks the total sales analysis.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},335:{question:`You have a column named UnitsInStock as shown in the following exhibit.

image/PL-300/PL-300-options-335.png

UnitsInStock has 75 non-null values, of which 51 are unique.

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic. NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"When a table visual is created in a report and UnitsInStock is added to the values, there will be [answer choice] in the table.":{1:`0 rows`,2:`1 row`,3:`51 rows`,4:`75 rows`},"Changing the Summarize by setting of the UnitsInStock column, and then adding the column to a table visual, will [answer choice] the number of rows in the table visual.":{1:`maintain`,2:`reduce`,3:`increase`}}},answer:{"When a table visual is created in a report and UnitsInStock is added to the values, there will be [answer choice] in the table.":`3`,"Changing the Summarize by setting of the UnitsInStock column, and then adding the column to a table visual, will [answer choice] the number of rows in the table visual.":`2`},alert:`The original said 75 rows. A Power BI table visual groups the non-summarized values and shows only the distinct values, so it shows 51 rows; the second answer (reduce) is kept.`,explanation:`Summarize by is set to None (Don't summarize). A table visual groups by the non-summarized columns, so it shows one row per distinct value of UnitsInStock: 51 rows, not one row per record (75).

If Summarize by is changed to an aggregation (Sum, Average, Count…), adding the column alone to a table visual returns a single aggregated value, so the number of rows is reduced (to 1).`,incorrects_explanation:``,referencies:`Microsoft Learn – Work with aggregates (sum, average, and so on) in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/service-aggregates)`},336:{question:`You plan to create a report that will display sales data from the last year for multiple regions. You need to restrict access to individual rows of the data on a per-region basis by using roles.

Which four actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-336.png`,answers:{1:`Publish the report.`,2:`Import the data to Power BI Desktop.`,3:`Add a filter to the report.`,4:`Create a role definition.`,5:`Assign users to the role.`}},answer:[`2`,`4`,`1`,`5`],alert:``,explanation:`RLS is defined in Power BI Desktop: load the data, then create roles with DAX table filter expressions (Manage roles). After publishing, role membership is assigned in the Power BI service, in the semantic model's Security settings.

Adding a report filter does not secure data and is not part of RLS.`,incorrects_explanation:``,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)`},337:{question:`You import a Power BI dataset that contains the following tables:

• Date
• Product
• Product Inventory

The Product Inventory table contains 25 million rows. A sample of the data is shown in the following table.

image/PL-300/PL-300-options-337.png

The Product Inventory table relates to the Date table by using the DateKey column. The Product Inventory table relates to the Product table by using the ProductKey column.

You need to reduce the size of the data model without losing information. What should you do?`,options:{type:`single`,answers:{A:`Change Summarization for DateKey to Don't Summarize.`,B:`Change the data type of UnitCost to Integer.`,C:`Remove the relationship between Date and Product Inventory.`,D:`Remove MovementDate.`}},answer:`D`,alert:``,explanation:`MovementDate holds the same information as DateKey, which already relates each row to the Date table. Removing the redundant column from a 25-million-row table reduces the model size without losing any information.`,incorrects_explanation:`• A: Summarization is metadata for default visual behaviour; it does not change storage size.
• B: UnitCost has decimals (0.19); converting to Integer loses information.
• C: Removing the relationship loses the ability to analyse inventory by date and does not significantly reduce size.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},338:{question:`You have more than 100 published datasets. Ten of the datasets were verified to meet your corporate quality standards.

You need to ensure that the 10 verified datasets appear at the top of the list of published datasets whenever users search for existing datasets. What should you do?`,options:{type:`single`,answers:{A:`Publish the datasets in an app.`,B:`Promote the datasets.`,C:`Feature the dataset on the home page.`,D:`Certify the datasets.`}},answer:`D`,alert:``,explanation:`Certification marks content as meeting the organization's quality standards (performed by authorized reviewers). Certified items get a badge and are listed first in discovery experiences such as the OneLake data hub and the Get data dialogs, ahead of promoted items.`,incorrects_explanation:`• A: Publishing in an app distributes content but does not change dataset ranking in search.
• B: Promotion is a lighter endorsement that anyone with write access can apply; it ranks below certification and does not express verification against corporate standards.
• C: Featuring content on Home adds a shortcut but does not affect dataset search ordering.`,referencies:`Microsoft Learn – Endorsement overview (https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview)`},339:{question:`You use Power BI Desktop to create a Power BI data model and a blank report. You need to add the Word Cloud visual shown in the following exhibit to the report.

image/PL-300/PL-300-options-339-1.png

The solution must minimize development effort. Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-339-2.png`,answers:{1:`From Power BI Desktop, get the Word Cloud visual from Microsoft AppSource.`,2:`From a web browser, download the PBIVIZ file for the Word Cloud visual from Microsoft AppSource.`,3:`Format the data colors and title.`,4:`Populate the drillthrough fields.`,5:`Populate the Category, Value, and Excludes fields.`}},answer:[`1`,`5`,`3`],alert:``,explanation:`Word Cloud is not a built-in visual. Getting it directly from AppSource inside Power BI Desktop (Get more visuals) is faster than downloading a .pbiviz file in a browser and importing it.

Then add data to its wells (Category for the words, Values for word size, Excludes for words to hide) and finally format the data colors and title. Drillthrough fields are not needed.`,incorrects_explanation:``,referencies:`Microsoft Learn – Power BI visuals from AppSource (https://learn.microsoft.com/en-us/power-bi/developer/visuals/power-bi-custom-visuals)`},340:{question:`You are using Power BI Desktop to connect to an Azure SQL database. The connection is configured as shown in the following exhibit.

image/PL-300/PL-300-options-340-1.png

image/PL-300/PL-300-options-340-2.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic. NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-340-3.png`,answers:{"The default timeout for the connection from Power BI Desktop to the database will be [answer choice].":{1:`unlimited`,2:`one minute`,3:`10 minutes`},"The Navigator will display [answer choice].":{1:`all the tables`,2:`only tables that contain data`,3:`only tables that contain hierarchies`}}},answer:{"The default timeout for the connection from Power BI Desktop to the database will be [answer choice].":`3`,"The Navigator will display [answer choice].":`1`},alert:``,explanation:`The Command timeout field is left empty, so the SQL Server connector uses its default command timeout of 10 minutes.

No SQL statement is specified, so the Navigator lists all the tables (and views) in db1 that the user can access, whether or not they contain data. "Navigate using full hierarchy" is cleared, so objects are not grouped by schema, but they are still all shown.`,incorrects_explanation:``,referencies:`Microsoft Learn – SQL Server database connector (https://learn.microsoft.com/en-us/power-query/connectors/sql-server)`},341:{question:`You have the dashboard shown in the following exhibit.

image/PL-300/PL-300-options-341-1.png

You need to modify the dashboard to display as shown in the following exhibit.

image/PL-300/PL-300-options-341-2.png

What should you do?`,options:{type:`single`,answers:{A:`Create and apply a custom dashboard theme.`,B:`Change the colors of the visuals in the report.`,C:`Apply the Dark dashboard theme.`,D:`Upload a snapshot image of the dashboard.`}},answer:`A`,alert:``,explanation:`The target dashboard has a grey background, light grey tiles and dark teal data colors. This combination is not one of the built-in dashboard themes, so you create a custom dashboard theme (in the service or by uploading a JSON theme file) that sets the background, tile background and data colors.`,incorrects_explanation:`• B: Changing colors in the report does not change the dashboard background or tile backgrounds (and pinned tiles do not automatically restyle).
• C: The built-in Dark theme uses a dark background and dark tiles with its own palette, which does not match the exhibit.
• D: A snapshot image creates a static tile; it does not restyle the dashboard.`,referencies:`Microsoft Learn – Use dashboard themes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-themes)`},342:{question:`You build a Power BI report that displays IoT temperature data streaming from a refrigerator. You publish the report to the Power BI service.

You need to be notified when the temperature rises above four degrees Celsius. What should you do?`,options:{type:`single`,answers:{A:`Set an alert on a KPI visual in the report.`,B:`Pin a card visual to a dashboard and create a subscription.`,C:`Pin a card visual to a dashboard and set an alert on the tile.`,D:`Pin a report page to a dashboard and set an alert on the page.`}},answer:`C`,alert:``,explanation:`Data-driven alerts are set on dashboard tiles of type card, KPI or gauge. Pin a card showing the temperature to a dashboard, then use Manage alerts on the tile to be notified when the value goes above 4.`,incorrects_explanation:`• A: Alerts cannot be set on visuals inside a report, only on dashboard tiles.
• B: Subscriptions send snapshots on a schedule; they are not triggered by data thresholds.
• D: Alerts are not supported on pinned live report page tiles.`,referencies:`Microsoft Learn – Set data alerts in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts)`},343:{question:`What should you create to meet the reporting requirements of the sales department?`,options:{type:`single`,image:`image/PL-300/PL-300-options-343.png`,answers:{A:`A calculated column that uses the following formula: IF(ISBLANK(Sales[sales_amount]), 0, (Sales[sales_amount]))`,B:`A measure that uses the following formula: SUM(Sales[sales_amount])`,C:`A measure that uses the following formula: SUMX(FILTER('Sales', 'Sales'[sales_amount] > 0), [sales_amount])`,D:`A calculated column that uses the following formula: ABS(Sales[sales_amount])`}},answer:`C`,alert:`Answer C is kept, but the original explanation (about a matrix by quarters) did not match the options and has been rewritten. The scenario (case study with Sales[sales_amount] and returns as negative values) is not in the associated case study file, so confidence is medium.`,explanation:`In the case study this question belongs to, the Sales table stores returns as negative values in sales_amount, and the sales department needs a sales total that excludes them.

A measure that iterates only the rows with a positive sales_amount (SUMX over FILTER(Sales, sales_amount > 0)) returns the total of actual sales and is evaluated dynamically in any filter context.

Total Sales =
SUMX (
    FILTER ( 'Sales', 'Sales'[sales_amount] > 0 ),
    [sales_amount]
)`,incorrects_explanation:`• A: Replacing blanks with 0 does not exclude negative (return) values, and a calculated column adds storage.
• B: SUM includes negative amounts, so returns would reduce the total.
• D: ABS turns returns into positive amounts, adding them to sales instead of excluding them.`,referencies:`Microsoft Learn – SUMX function (DAX) (https://learn.microsoft.com/en-us/dax/sumx-function-dax)
Microsoft Learn – FILTER function (DAX) (https://learn.microsoft.com/en-us/dax/filter-function-dax)`},344:{question:`You attempt to connect Power BI Desktop to a Cassandra database. From the Get Data connector list, you discover that there is no specific connector for the Cassandra database.

You need to select an alternate data connector that will connect to the database. Which type of connector should you choose?`,options:{type:`single`,answers:{A:`Microsoft SQL Server database`,B:`ODBC`,C:`OData`,D:`OLE DB`}},answer:`B`,alert:``,explanation:`When there is no native connector, Power BI Desktop can use generic interfaces. Cassandra provides ODBC drivers (e.g. from DataStax or Simba), so after installing the driver you can connect with the ODBC connector using a DSN or connection string.`,incorrects_explanation:`• A: The SQL Server connector only connects to SQL Server engines.
• C: OData requires the source to expose an OData feed, which Cassandra does not do natively.
• D: OLE DB requires an OLE DB provider for the source; Cassandra drivers are typically ODBC, which is the expected generic connector.`,referencies:`Microsoft Learn – Connect to data sources in Power BI Desktop by using generic interfaces (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-connect-using-generic-interfaces)`},345:{question:`You have a Power BI report that contains four pages. All the pages contain a slicer for a field named Country.

You need to ensure that when a user selects a country on page 1, the selection is retained on page 2 and page 3. The solution must prevent page 4 from being affected by selections on the other pages.

What should you do?`,options:{type:`single`,answers:{A:`Remove the Country slicer from page 1, page 2, and page 3. Add the Country field to the report-level filters.`,B:`Remove the Country slicer from page 1, page 2, and page 3. Add the Country field to the page-level filters.`,C:`Sync the Country slicer on page 1, page 2, and page 3.`,D:`Move the Country slicer from page 2 and page 3 to page 1.`}},answer:`C`,alert:``,explanation:`The Sync slicers pane lets you choose on which pages a slicer is visible and synchronized. Syncing the Country slicer on pages 1, 2 and 3 keeps the selection across those pages, while leaving page 4 out of the sync group keeps it independent.`,incorrects_explanation:`• A: Report-level filters apply to all pages, including page 4.
• B: Page-level filters are set independently per page and do not propagate a user's selection.
• D: A slicer on page 1 only filters page 1 unless it is synced.`,referencies:`Microsoft Learn – Slicers in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-slicers)`},346:{question:`You need to create a Power BI theme that will be used in multiple reports. The theme will include corporate branding for font size, color, and bar chart formatting.

What should you do?`,options:{type:`single`,answers:{A:`Create a theme as a PBIVIZ file and import the theme into Power BI Desktop.`,B:`Create a theme as a JSON file and import the theme into Power BI Desktop.`,C:`From Power BI Desktop, use a built-in report theme.`,D:`From Power BI Desktop, customize the current theme.`}},answer:`B`,alert:``,explanation:`Report themes are JSON files. A JSON theme can define data colors, text classes (fonts and sizes) and visual-specific styles (visualStyles) such as bar chart formatting, and the same file can be imported (Browse for themes) into any report.`,incorrects_explanation:`• A: PBIVIZ is the package format for custom visuals, not themes.
• C: Built-in themes do not contain the corporate branding.
• D: Customizing the current theme affects only the current report and has limited options (e.g. no per-visual formatting) unless exported to JSON.`,referencies:`Microsoft Learn – Use report themes in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes)`},347:{question:`You build a Power BI report that displays IoT temperature data streaming from a refrigerator. You publish the report to the Power BI service.

You need to be notified when the temperature rises above four degrees Celsius. What should you do?`,options:{type:`single`,answers:{A:`Pin a report page to a dashboard and set an alert on the page.`,B:`Set an alert on a KPI visual in the report.`,C:`Pin a card visual to a dashboard and set an alert on the tile.`,D:`Pin a card visual to a dashboard and create a subscription.`}},answer:`C`,alert:``,explanation:`Data alerts are configured on dashboard tiles created from card, KPI or gauge visuals. Pin a card with the temperature to a dashboard and add an alert rule (above 4) on that tile.`,incorrects_explanation:`• A: Alerts are not available on pinned live report page tiles.
• B: Alerts cannot be set on visuals in a report, only on dashboard tiles.
• D: Subscriptions are schedule-based snapshots, not threshold notifications.`,referencies:`Microsoft Learn – Set data alerts in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts)`},348:{question:`You have a Power BI imported dataset that contains the data model shown in the following exhibit.

image/PL-300/PL-300-options-348-1.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic. NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-348-2.png`,answers:{"Changing the [answer choice] setting of the relationships will improve report query performance.":{1:`Cardinality`,2:`Cross filter direction`,3:`Assume Referential Integrity`},"The data model is organized into a [answer choice].":{1:`star schema`,2:`snowflake schema`,3:`denormalized table`}}},answer:{"Changing the [answer choice] setting of the relationships will improve report query performance.":`2`,"The data model is organized into a [answer choice].":`1`},alert:``,explanation:`Several relationships (SeparationReason, Ethnicity, BU, AgeGroup) use both-directions cross filtering. Bidirectional filters add query work and can introduce ambiguity; setting them to Single (dimension filters fact) improves query performance.

The Employee fact table is surrounded by dimension tables that each relate directly to it, with no dimension-to-dimension chains, so the model is a star schema. Assume Referential Integrity only applies to DirectQuery, and cardinality is already correct (one-to-many).`,incorrects_explanation:``,referencies:`Microsoft Learn – Bi-directional relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},349:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

From Power Query Editor, you profile the data shown in the following exhibit.

image/PL-300/PL-300-options-349.png

The IoT GUID and IoT ID columns are unique to each row in the query. You need to analyze IoT events by the hour and day of the year. The solution must improve dataset performance.

Solution: You split the IoT DateTime column into a column named Date and a column named Time.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:`The original said No. Splitting the DateTime column into Date and Time is the recommended technique to reduce cardinality (it improves compression) and allows analysis by day and by hour through date and time dimensions, so it meets the goal.`,explanation:`A datetime column whose values are almost unique per row (date + time to the second) has very high cardinality and compresses poorly in VertiPaq. Splitting it into a Date column and a Time column is the technique recommended by Microsoft to reduce cardinality: Date has at most 366 distinct values per year and Time at most 86,400, so each column compresses far better than the combined datetime.

The Date column can be related to a date dimension (which provides day of year) and the Time column to a time dimension (which provides hour), so the analysis by hour and day of the year is supported while model size and query performance improve.`,incorrects_explanation:`• B: Splitting date and time is the standard cardinality-reduction technique; it both improves performance and enables analysis by day and by hour through date and time dimensions.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/power-bi/guidance/star-schema)`},350:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

From Power Query Editor, you profile the data shown in the following exhibit.

image/PL-300/PL-300-options-350.png

The IoT GUID and IoT ID columns are unique to each row in the query. You need to analyze IoT events by the hour and day of the year. The solution must improve dataset performance.

Solution: You remove the IoT GUID column and retain the IoT ID column.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:`Question from a series in which the official answer varies depending on the source; removing the redundant GUID column improves performance and does not prevent the analysis, so Yes is kept.`,explanation:`IoT GUID and IoT ID are both unique per row, so they are redundant. The GUID is a long, high-cardinality text column that compresses very poorly; removing it reduces model size and improves performance, while IoT ID (an integer, which compresses better) still identifies each row.

The IoT DateTime column is untouched, so the analysis by hour and day of the year remains possible.`,incorrects_explanation:`• B: Removing an unnecessary, high-cardinality text column is a standard data-reduction technique and does not affect the date/time analysis.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Optimization guide for Power BI (https://learn.microsoft.com/power-bi/guidance/power-bi-optimization-guide)`},351:{question:`You have the Power BI data model shown in the following exhibit.

image/PL-300/PL-300-options-351-1.png

The Country table contains the following data.

image/PL-300/PL-300-options-351-2.png

You create two row-level security (RLS) roles named Manager and CFO. You plan to publish the dataset to the Power BI service.

You need to create DAX expressions for the RLS filters. The solution must meet the following requirements:

• Each manager must see only the data in the Sales and Human Resources tables for their own country.
• The CFO must be prevented from seeing the data in the Human Resources table.
• The CFO must see the sales data of all countries.

How should you complete the DAX expressions to meet the requirements? To answer, drag the appropriate expressions to the correct targets. Each expression may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.

NOTE: Each correct selection is worth one point.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-351-3.png`,answers:{1:`[Country]= "USA"`,2:`[Email]= userprincipalname()`,3:`[Manager]= "CFO"`,4:`False()`,5:`True()`}},answer:{"Human Resources":`4`,Country:`5`},alert:`The original placed [Email] = userprincipalname() in Country, mixing the Manager role with that of the CFO (False() in Human Resources only makes sense for the CFO). For the CFO, Country must be True() so that they see the sales of all the countries; with the filter by email they would only see USA. The images of the question text could not be extracted for this question and those of Q358 (the same question) have been reused.`,explanation:`The answer area (Human Resources and Country) defines the CFO role. For the Human Resources table, the filter False() evaluates to FALSE for every row, so the CFO sees no Human Resources data.

For the Country table, True() returns every row (equivalent to no filter), so the CFO sees the sales of all countries through the Country → Sales relationship. Using [Email] = USERPRINCIPALNAME() here would restrict the CFO to the USA row only (cfo@msn.com), which violates the requirement.

The Manager role (not part of this answer area) would use [Email] = USERPRINCIPALNAME() on the Country table, which propagates to Sales and Human Resources.`,incorrects_explanation:``,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/power-bi/enterprise/service-admin-rls)
Microsoft Learn – USERPRINCIPALNAME function (DAX) (https://learn.microsoft.com/dax/userprincipalname-function-dax)`},352:{question:`You create a data model in Power BI. Report developers and users provide feedback that the data model is too complex. The model contains the following tables.

image/PL-300/PL-300-options-352-1.png

The model has the following relationships:

• There is a one-to-one relationship between Sales_Region and Region_Manager.
• There are more records in Manager than in Region_Manager, but every record in Region_Manager has a corresponding record in Manager.
• There are more records in Sales_Manager than in Sales_Region, but every record in Sales_Region has a corresponding record in Sales_Manager.

You need to denormalize the model into a single table. Only managers who are associated to a sales region must be included in the reports.

Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.

NOTE: More than one order of answer choices is correct. You will receive credit for any of the correct orders you select.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-352-2.png`,answers:{1:`Merge [Region_Manager] and [Manager] by using an inner join.`,2:`Merge [Sales_Manager] and [Sales_Region] by using a left join.`,3:`Merge [Sales_Region] and [Sales_Manager] by using an inner join.`,4:`Merge [Sales_Region] and [Sales_Manager] by using an inner join as a new query named [Sales_Region_and_Manager].`,5:`Merge [Sales_Region] and [Region_Manager] by using a right join as a new query named [Sales_Region_and_Region_Manager].`,6:`Merge [Sales_Region] and [Region_Manager] by using an inner join.`}},answer:[`1`,`6`,`3`],alert:`The original started with a right join "as a new query" (E), but that creates an additional table and the later merges on Sales_Region do not end up in a single table. The consistent sequence is to perform three inner joins on the existing queries (A, F, C), which also exclude the managers without a region.`,explanation:`The goal is one denormalized table, so every merge should be applied to the existing queries (ending in Sales_Region) rather than creating additional queries. Inner joins keep only matching rows, so only managers associated with a sales region are kept.

Merging Region_Manager with Manager (inner) adds the manager names to the bridge table and drops managers that are not assigned to any region. Merging Sales_Region with Region_Manager (inner) brings the region manager into Sales_Region, and merging Sales_Region with Sales_Manager (inner) adds the sales managers. Because merges reference the other queries, more than one order is accepted.`,incorrects_explanation:`• B: A left join from Sales_Manager keeps sales managers that are not associated with a region, and it merges into the wrong base table.
• D: Creating a new query leaves Sales_Region and the new query as separate tables, so the model is not reduced to a single table.
• E: Creating a new query does not produce a single table, and a right join is unnecessary for a one-to-one relationship.`,referencies:`Microsoft Learn – Merge queries overview (https://learn.microsoft.com/power-query/merge-queries-overview)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/power-bi/guidance/star-schema)`},353:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have a Power BI report that imports a date table and a sales table from an Azure SQL database data source. The sales table has the following date foreign keys:

• Due Date
• Order Date
• Delivery Date

You need to support the analysis of sales over time based on all the date foreign keys.

Solution: For each date foreign key, you add inactive relationships between the sales table and the date table.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Inactive relationships are never used to propagate filters by default. Visuals and slicers use only the active relationship, so creating inactive relationships alone does not let users analyze sales by those dates.

To use an inactive relationship you must also create measures that activate it with USERELATIONSHIP inside CALCULATE, or use separate (role-playing) date tables with active relationships.`,incorrects_explanation:`• A: Inactive relationships only prepare the model; without measures using USERELATIONSHIP (or separate date tables), no analysis by those dates is possible.`,referencies:`Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/power-bi/guidance/relationships-active-inactive)
Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/dax/userelationship-function-dax)`},354:{question:`You have the Azure SQL databases shown in the following table.

image/PL-300/PL-300-options-354-1.png

You plan to build a single PBIX file to meet the following requirements:

• Data must be consumed from the database that corresponds to each stage of the development lifecycle.
• Power BI deployment pipelines must NOT be used.
• The solution must minimize administrative effort.

What should you do? To answer, select the appropriate options in the answer area.`,options:{type:`hotspot`,subtype:`table`,answers:{Create:{1:`One parameter`,2:`Two parameters`,3:`Three parameters`},"Parameter type":{1:`Text`,2:`True/False`,3:`Decimal number`}},answer_image:`image/PL-300/PL-300-options-354-3.png`},answer:{Create:`1`,"Parameter type":`1`},alert:``,explanation:`Only the server URL changes between stages (dev, uat, prod .database.windows.net), so a single Power Query parameter that stores the server name is enough. The source step references the parameter, and switching environment only requires changing its value (in Desktop or in the semantic model settings in the service).

Server names are strings, so the parameter type must be Text.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using parameters (Power Query) (https://learn.microsoft.com/power-query/power-query-query-parameters)`},355:{question:`You are creating a dashboard by using the Power BI service. You have an existing report page that contains three charts.

You need to add the charts to the dashboard while maintaining the interactivity between the charts.

What should you do?`,options:{type:`single`,answers:{A:`Pin each chart as a tile.`,B:`Edit interactions in the report and set all interactions to Filter.`,C:`Edit the dashboard theme and pin each chart as a tile.`,D:`Pin the report page as a live page.`}},answer:`D`,alert:``,explanation:`Pinning an entire report page as a live page adds the page to the dashboard as a single live tile. The visuals on it remain interactive: selecting a value in one chart cross-filters the others, and slicers keep working.`,incorrects_explanation:`• A: Individually pinned visual tiles do not interact with each other; selecting a tile just opens the source report.
• B: Edit interactions only affects behaviour inside the report, not between separate dashboard tiles.
• C: A dashboard theme only changes appearance; individual tiles still do not interact.`,referencies:`Microsoft Learn – Pin an entire report page to a Power BI dashboard (https://learn.microsoft.com/power-bi/create-reports/service-dashboard-pin-live-tile-from-report)`},356:{question:`You are creating a query to be used as a Country dimension in a star schema. A snapshot of the source data is shown in the following table.

image/PL-300/PL-300-options-356.png

You need to create the dimension. The dimension must contain a list of unique countries.

Which two actions should you perform? Each correct answer presents part of the solution.`,options:{type:`multiple`,answers:{A:`Remove duplicates from the Country column.`,B:`Remove duplicates from the City column.`,C:`Remove duplicates from the table.`,D:`Delete the City column.`,E:`Delete the Country column.`}},answer:[`A`,`D`],alert:``,explanation:`The source is at city grain, so countries repeat. Deleting the City column removes the attribute that does not belong to a Country dimension, and removing duplicates from the Country column leaves exactly one row per country.`,incorrects_explanation:`• B: Cities are already unique; removing duplicates on City keeps every row and countries still repeat.
• C: While City is still present every row (Country + City) is unique, so removing duplicates from the table has no effect.
• E: Country is the attribute the dimension needs.`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/power-bi/guidance/star-schema)
Microsoft Learn – Remove duplicates (Power Query) (https://learn.microsoft.com/power-query/working-with-duplicates)`},357:{question:`You have a Power BI report that contains three pages. The pages are used to analyze sales across various countries. You add a slicer named Country to each page of the report.

You need to configure the report to meet the following requirements:

• When a user selects a country on the first page, the report must filter the other pages.
• The second and third pages must display only the filtered results.

Which task should you perform for each requirement? To answer, drag the appropriate task to the correct requirement. Each task may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.

NOTE: Each correct selection is worth one point.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-357.png`,answers:{1:`Add the Country field to the filters on all the pages`,2:`Configure the Country slicer to sync across all the pages`,3:`Configure the Country slicer to sync only on the second and third pages`,4:`Hide the Country slicer on the second and third pages`}},answer:{"When a user selects a country on the first page, the report must filter the other pages":`2`,"The second and third pages must display only the filtered results":`4`},alert:``,explanation:`Syncing the Country slicer across all pages (Sync slicers pane) makes a selection on the first page apply to the other pages.

Hiding the synced slicer on the second and third pages keeps the filter applied there, but users cannot change it, so those pages show only the results filtered from the first page.`,incorrects_explanation:``,referencies:`Microsoft Learn – Sync separate slicers in Power BI reports (https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-slicers#sync-and-use-slicers-on-other-pages)`},358:{question:`You have the Power BI data model shown in the following exhibit.

image/PL-300/PL-300-options-358-1.png

The Country table contains the following data.

image/PL-300/PL-300-options-358-2.png

You create two row-level security (RLS) roles named Manager and CFO. You plan to publish the dataset to the Power BI service.

You need to create DAX expressions for the RLS filters. The solution must meet the following requirements:

• Each manager must see only the data in the Sales and Human Resources tables for their own country.
• The CFO must be prevented from seeing the data in the Human Resources table.
• The CFO must see the sales data of all countries.

How should you complete the DAX expressions to meet the requirements? To answer, drag the appropriate expressions to the correct targets. Each expression may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.

NOTE: Each correct selection is worth one point.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-358-3.png`,answers:{1:`[Country]= "USA"`,2:`[Email]= userprincipalname()`,3:`[Manager]= "CFO"`,4:`False()`,5:`True()`}},answer:{"Human Resources":`4`,Country:`5`},alert:``,explanation:`These filters define the CFO role. False() on the Human Resources table returns no rows, so the CFO cannot see any Human Resources data.

True() on the Country table keeps every country, so through the Country → Sales relationship the CFO sees the sales of all countries. A filter such as [Email] = USERPRINCIPALNAME() or [Country] = "USA" would restrict the CFO to a single country.`,incorrects_explanation:``,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/power-bi/enterprise/service-admin-rls)`},359:{question:`You are building a Power BI report. Users will view the report by using their mobile device.

You need to configure the report to display data based on each user's location.

Which two actions should you perform? Each correct answer presents part of the solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`For the relevant columns, set synonyms to match common geographical terms.`,B:`From Power Query Editor, detect the data types of the relevant columns.`,C:`Use the columns of the geography data type in all visuals.`,D:`Create a hierarchy for columns of the geography data type.`,E:`In Data Category, set the geographic data category for the relevant columns.`}},answer:[`C`,`E`],alert:`The part about the geographic category (E) is clear; the second option (C) is the most defensible, but the wording of the exam is ambiguous.`,explanation:`Geographic filtering in the Power BI mobile apps relies on columns that are categorized as geographic data (City, State or Province, Country/Region) in Power BI Desktop through the Data Category property.

The report visuals must use those categorized columns, so that the mobile app can filter the report to the values that match the device location.`,incorrects_explanation:`• A: Synonyms are used by Q&A, not by location-based filtering.
• B: Data types alone do not mark a column as geographic; the data category is required.
• D: Hierarchies enable drill-down but are not needed for location filtering.`,referencies:`Microsoft Learn – Filter a report by geographic location in the Power BI mobile apps (https://learn.microsoft.com/power-bi/consumer/mobile/mobile-apps-geographic-filtering)
Microsoft Learn – Specify data categories in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-data-categorization)`},360:{question:`You have a Power BI report that contains a page. The page contains the following:

• A shape named Shape 1
• A card named Sales Summary
• A clustered bar chart named Sales by Region

You need to ensure that Sales Summary renders on top of Shape 1.

What should you modify?`,options:{type:`single`,answers:{A:`Tab order in the Selection pane`,B:`Layer order in the Selection pane`,C:`Maintain layer order in the General visual settings`,D:`Vertical alignment in the Canvas settings`}},answer:`B`,alert:``,explanation:`The Layer order list in the Selection pane controls the z-order of objects on the page: items higher in the list render on top. Moving Sales Summary above Shape 1 makes the card render in front of the shape.`,incorrects_explanation:`• A: Tab order controls keyboard navigation, not visual stacking.
• C: Maintain layer order only prevents a selected visual from jumping to the front; it does not set the order.
• D: Vertical alignment positions the page in the canvas, not the stacking of visuals.`,referencies:`Microsoft Learn – Use the Selection pane to manage focus and layer order (https://learn.microsoft.com/power-bi/create-reports/desktop-accessibility-creating-tools)`},361:{question:`You use Power Query Editor to preview customer feedback data. You need to use AI Insights to add a column of enhanced data based on the customer feedback. The solution must identify the following:

• What the customers most often provide feedback about
• Whether the customers like your company's product
• The language of the feedback

Which AI Insights service should you use for each output? To answer, drag the appropriate services to the correct outputs. Each service may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.

NOTE: Each correct selection is worth one point.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-361.png`,answers:{1:`Image Tagging`,2:`Key Phrase Extraction`,3:`Language Detection`,4:`Sentiment Analysis`}},answer:{"What the customers most often provide feedback about":`2`,"Whether the customers like your company's product":`4`,"The language of the feedback":`3`},alert:``,explanation:`Key Phrase Extraction returns the main talking points of each text, revealing what customers comment on most often. Sentiment Analysis returns a score from negative to positive, showing whether customers like the product. Language Detection returns the language name and ISO code of each text.

Image Tagging works on images, not on text feedback.`,incorrects_explanation:``,referencies:`Microsoft Learn – Use AI Insights in Power BI Desktop (https://learn.microsoft.com/power-bi/connect-data/desktop-ai-insights)
Microsoft Learn – Tutorial: Use Cognitive Services in Power BI (https://learn.microsoft.com/power-bi/connect-data/service-tutorial-use-cognitive-services)`},362:{question:`You are creating a Power BI model in Power BI Desktop.

You need to create a calculated table named Numbers that will contain all the integers from -100 to 100.

How should you complete the DAX calculation? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.

Numbers = [Box 1] [Box 2]`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`GENERATE`,2:`GENERATEALL`,3:`GENERATESERIES`},"Box 2":{1:`( 100, 1, 200 )`,2:`( -100, 100, 1 )`,3:`( -1, -100, 100 )`}},answer_image:`image/PL-300/PL-300-options-362.png`},answer:{"Box 1":`3`,"Box 2":`2`},alert:``,explanation:`GENERATESERIES(StartValue, EndValue [, IncrementValue]) returns a single-column table (column Value) with an arithmetic series.

Numbers = GENERATESERIES ( -100, 100, 1 )

GENERATE and GENERATEALL return the Cartesian product of two tables and cannot create a number series. (100, 1, 200) would return an empty table (start greater than end) and (-1, -100, 100) is also an invalid range.`,incorrects_explanation:``,referencies:`Microsoft Learn – GENERATESERIES function (DAX) (https://learn.microsoft.com/dax/generateseries-function)`},363:{question:`You have a Power BI report named ReportA. You have a Power BI tenant that allows users to export data.

You need to ensure that consumers of ReportA cannot export any data from visuals.

Which two actions should you perform? Each correct answer presents a complete solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`From Power BI Desktop, modify the Data Load settings.`,B:`From the Power BI service, modify the Report settings.`,C:`From Power BI Desktop, modify the Report settings.`,D:`From the Power BI service, modify the dataset permissions.`}},answer:[`B`,`C`],alert:`The original gave B and D. The export setting per report exists both in Power BI Desktop (Report settings of the current file) and in the service; the dataset permissions do not prevent exporting summarized data and would affect other reports. Correct: B and C.`,explanation:`The per-report Export data setting (No export allowed / Summarized data only / Summarized and underlying data) is available in two places: in Power BI Desktop under File > Options and settings > Options > Current file > Report settings, and in the Power BI service under the report's Settings. Setting it to No export allowed in either place blocks export from all visuals of ReportA, so each is a complete solution.`,incorrects_explanation:`• A: Data Load settings control type detection, relationships and loading, not export.
• D: Changing dataset permissions (for example removing Build) does not reliably block exporting summarized data from visuals, and it affects every report that uses the dataset, not only ReportA.`,referencies:`Microsoft Learn – Export data from visualizations (https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-export-data)`},364:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have a Power BI report that imports a date table and a sales table from an Azure SQL database data source. The sales table has the following date foreign keys:

• Due Date
• Order Date
• Delivery Date

You need to support the analysis of sales over time based on all three dates at the same time.

Solution: From the Fields pane, you rename the date table as Due Date. You use a DAX expression to create Order Date and Delivery Date as calculated tables. You create active relationships between the sales table and each date table.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`This implements role-playing dimensions with one physical date table per role. Each table has its own active relationship to the corresponding foreign key, so users can filter and group by Due Date, Order Date and Delivery Date independently and simultaneously (for example, with three slicers).

The calculated tables can be created as copies of the date table, for example Order Date = 'Due Date' or ALL ( 'Due Date' ).`,incorrects_explanation:`• B: Duplicating the date table for each role with active relationships is the recommended pattern to analyze all dates at the same time.`,referencies:`Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/power-bi/guidance/relationships-active-inactive)
Microsoft Learn – Create calculated tables in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-calculated-tables)`},365:{question:`You have data in a Microsoft Excel worksheet as shown in the following table.

image/PL-300/PL-300-options-365.png

You need to use Power Query to clean and transform the dataset. The solution must meet the following requirements:

• If the discount column returns an error, a discount of 0.05 must be used.
• All the rows of data must be maintained.
• Administrative effort must be minimized.

What should you do in Power Query Editor?`,options:{type:`single`,answers:{A:`Select Keep Errors.`,B:`Edit the query in the Query Errors group.`,C:`Select Replace Errors.`,D:`Select Remove Errors.`}},answer:`C`,alert:``,explanation:`Replace Errors substitutes every error value in the selected column with a fixed value (0.05) in a single step, keeping all rows.`,incorrects_explanation:`• A: Keep Errors keeps only the rows with errors and removes the rest.
• B: The Query Errors group is created by error reports for troubleshooting; editing it does not fix the source values.
• D: Remove Errors deletes the rows that contain errors, so not all rows are maintained.`,referencies:`Microsoft Learn – Dealing with errors in Power Query (https://learn.microsoft.com/power-query/dealing-with-errors)`},366:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have a Power BI report that imports a date table and a sales table from an Azure SQL database data source. The sales table has the following date foreign keys:

• Due Date
• Order Date
• Delivery Date

You need to support the analysis of sales over time based on all three dates at the same time.

Solution: You create measures that use the USERELATIONSHIP DAX function to filter sales on the inactive relationships between the sales table and the date table.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`With a single date table, each measure activates one relationship at a time. A slicer on the date table filters all three measures by the same dates, so you cannot filter by Order Date, Due Date and Delivery Date independently at the same time.

Analyzing by all three dates simultaneously requires role-playing dimensions: a separate date table for each role, each with an active relationship.`,incorrects_explanation:`• A: USERELATIONSHIP measures share one date filter context, so the three dates cannot be analyzed independently at the same time.`,referencies:`Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/power-bi/guidance/relationships-active-inactive)
Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/dax/userelationship-function-dax)`},367:{question:`From Power Query Editor, you attempt to execute a query and receive the following error message.

DataSource.Error: Could not find file.

What are two possible causes of the error? Each correct answer presents a complete solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`The file is locked.`,B:`An incorrect privacy level was used for the data source.`,C:`The referenced file was moved to a new location.`,D:`You do not have permissions to the file.`}},answer:[`C`,`D`],alert:`The cause of a moved file (C) is clear; the cause of permissions (D) is the second most defensible option, although a locked file could also produce access errors.`,explanation:`"Could not find file" means Power Query cannot reach the file at the configured path. This happens when the file was moved, renamed or deleted, or when the account running the query has no permission to the folder or file, in which case the path cannot be resolved.`,incorrects_explanation:`• A: A locked file returns a sharing/access error (file in use by another process), not "could not find file".
• B: Privacy level problems raise Formula.Firewall errors when combining sources.`,referencies:`Microsoft Learn – Power Query privacy levels (https://learn.microsoft.com/power-bi/enterprise/desktop-privacy-levels)
Microsoft Learn – Troubleshooting refresh scenarios (https://learn.microsoft.com/power-bi/connect-data/refresh-troubleshooting-refresh-scenarios)`},368:{question:`You have a collection of reports for the HR department of your company.

You need to create a visualization for the HR department that shows historical employee counts and predicts trends during the next six months.

Which type of visualization should you use?`,options:{type:`single`,answers:{A:`key influencers`,B:`ribbon chart`,C:`line chart`,D:`scatter chart`}},answer:`C`,alert:``,explanation:`A line chart shows the historical trend over a continuous date axis, and its Analytics pane includes a Forecast feature (exponential smoothing) where you can set the forecast length, for example six months.`,incorrects_explanation:`• A: Key influencers explains the factors that drive a metric; it does not forecast.
• B: A ribbon chart shows rank changes between categories and has no forecast.
• D: A scatter chart shows the relationship between two measures and has no forecast.`,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-analytics-pane)`},369:{question:`You need to create a visual that compares profit across 10 product categories for a selected quarter.

What is the best visual to use to achieve the goal?`,options:{type:`single`,answers:{A:`an area chart`,B:`a funnel chart`,C:`a clustered bar chart`,D:`a line chart`}},answer:`C`,alert:``,explanation:`Comparing one measure (profit) across a small set of discrete categories at a single point in time is the classic use of a bar chart: bars share a common baseline, so differences in length are easy to compare, and category labels are easy to read.`,incorrects_explanation:`• A: Area charts show the evolution of a value over a continuous axis such as time.
• B: Funnel charts show sequential stages of a process, not independent categories.
• D: Line charts show trends over time; connecting unrelated categories with a line is misleading.`,referencies:`Microsoft Learn – Visualization types in Power BI (https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a)`},370:{question:`You have a Power BI report that contains the table visual shown in the following exhibit.

image/PL-300/PL-300-options-370.png

You need to modify the visual so that it displays the data in the required layout. (The second exhibit with the target layout and the rest of the requirement text are missing in the source; in the original exam item the target shows Total Sales and Total Cost as rows and the order dates as columns.)

Which visual type and format setting should you use? To answer, select the appropriate options in the answer area.`,options:{type:`hotspot`,subtype:`table`,answers:{Type:{1:`Matrix`,2:`Multi-row card`,3:`Table`},Format:{1:`Set Rows subtotals to Off.`,2:`Set Stepped layout to Off.`,3:`Set Switch values to rows to On.`}}},answer:{Type:`1`,Format:`3`},alert:`The original answered "Set Stepped layout to Off", but the target exhibit (missing from the PDF) shows the measures as rows; for that, "Switch values to rows" must be turned on. Low confidence because the text and the second image of the question have not been preserved.`,explanation:`All the format options offered (Row subtotals, Stepped layout, Switch values to rows) exist only for the Matrix visual, so the visual type must be Matrix.

To show the measures (Total Sales and Total Cost) as row headers instead of as columns, use the Values card setting Switch values to rows = On (Format > Values > Options). Stepped layout only changes the indentation of row hierarchies and would not change the orientation of the measures.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create a matrix visual in Power BI (https://learn.microsoft.com/power-bi/visuals/desktop-matrix-visual)`},371:{question:`You have a Power BI model that contains the following data.

image/PL-300/PL-300-options-371.png

The Date table relates to the Sales table by using the Date columns.

You need to create a calculated table that will contain the total sales for each calendar year. How should you complete the DAX expression? To answer, select the appropriate options in the answer area.

SalesSummary =
[Box 1] ( Sales, [Box 2], "Sales", SUM ( Sales[Sale] ) )`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`ROLLUP`,2:`SELECTCOLUMNS`,3:`SUMMARIZE`},"Box 2":{1:`Date[Date]`,2:`Date[Year]`,3:`Sales[Date]`}}},answer:{"Box 1":`3`,"Box 2":`2`},alert:``,explanation:`SUMMARIZE groups a table by one or more columns (including columns of related tables reached through many-to-one relationships) and can add aggregated columns. Grouping Sales by the related 'Date'[Year] column returns one row per calendar year with its total sales.

SalesSummary =
SUMMARIZE (
    Sales,
    'Date'[Year],
    "Sales", SUM ( Sales[Sale] )
)

ROLLUP is only a modifier used inside SUMMARIZE, and SELECTCOLUMNS does not group rows. Grouping by Date[Date] or Sales[Date] would return one row per day, not per year.`,incorrects_explanation:``,referencies:`Microsoft Learn – SUMMARIZE function (DAX) (https://learn.microsoft.com/dax/summarize-function-dax)`},372:{question:`You have a Power BI data model that contains a table named Employees. The table has the following columns:

• Employee Name
• Email Address
• Start Date
• Job Title

You are implementing dynamic row-level security (RLS). You need to create a table filter to meet the following requirements:

• Users must see only their own employee data.
• The DAX expression must work in both Power BI Desktop and the Power BI service.

Which expression should you use?`,options:{type:`single`,image:`image/PL-300/PL-300-options-372.png`,answers:{A:`[Email Address] = USERNAME()`,B:`[Employee Name] = USERPRINCIPALNAME()`,C:`[Email Address] = USERPRINCIPALNAME()`,D:`[Employee Name] = USERNAME()`}},answer:`C`,alert:`The original gave B, but according to the image option B compares [Employee Name] with USERPRINCIPALNAME(), which will never match. The correct one is C: [Email Address] = USERPRINCIPALNAME(), which works the same way in Desktop and in the service.`,explanation:`USERPRINCIPALNAME() returns the user's UPN (user@domain, usually the email address) both in Power BI Desktop and in the Power BI service, so it must be compared with the Email Address column.

USERNAME() returns DOMAIN\\user in Power BI Desktop and the UPN only in the service, so it does not behave consistently in both.`,incorrects_explanation:`• A: USERNAME() returns DOMAIN\\user in Power BI Desktop, which does not match the email address.
• B: The UPN is an email-style identifier; it never matches the employee's display name.
• D: USERNAME() is inconsistent between Desktop and the service, and it is compared with the name instead of the email.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/power-bi/enterprise/service-admin-rls)
Microsoft Learn – USERPRINCIPALNAME function (DAX) (https://learn.microsoft.com/dax/userprincipalname-function-dax)`},373:{question:`You have a project management app that is fully hosted in Microsoft Teams. The app was developed by using Microsoft Power Apps.

You need to create a Power BI report that connects to the project management app.

Which connector should you select?`,options:{type:`single`,answers:{A:`Microsoft Teams Personal Analytics`,B:`SQL Server database`,C:`Dataverse`,D:`Dataflows`}},answer:`C`,alert:``,explanation:`Power Apps built and hosted in Microsoft Teams store their data in Dataverse for Teams. Power BI Desktop connects to those tables with the Dataverse connector.`,incorrects_explanation:`• A: Teams Personal Analytics reports on a user's Teams activity, not on app data.
• B: An app fully hosted in Teams stores its data in Dataverse for Teams, not in SQL Server.
• D: Dataflows connect to Power BI/Power Platform dataflows, not to the app's tables.`,referencies:`Microsoft Learn – Create a Power BI report using a Dataverse for Teams table (https://learn.microsoft.com/power-apps/teams/create-a-power-bi-report)
Microsoft Learn – About the Dataverse for Teams environment (https://learn.microsoft.com/power-platform/admin/about-teams-environment)`},374:{question:`You have a Power BI report that contains a page. The page contains the following visuals:

• A card
• A matrix
• A bar chart

You need to configure the page to ensure that the card and the bar chart are unaffected when a user drills down in the matrix. The card and the bar chart must change when a user selects a cell in the matrix.

What should you configure? To answer, select the appropriate options in the answer area.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-374.png`,answers:{"Visual type":{1:`Bar chart`,2:`Card`,3:`Matrix`},Set:{1:`Edit Interactions to Filter`,2:`Edit Interactions to None`,3:`Apply drill down filters to Selected visual`}}},answer:{"Visual type":`3`,Set:`1`},alert:`The "Filter" interaction from the matrix is the most defensible answer; the drill-down behavior depends on the "Drilling filters other visuals" option, which is turned off by default.`,explanation:`Interactions are configured on the source visual, so you select the matrix and use Edit interactions to set the card and the bar chart to Filter. Selecting a cell in the matrix then filters both visuals.

Drill-down actions affect other visuals only when the Drilling filters other visuals option is enabled. Leaving it off (the default) keeps the card and bar chart unaffected when the user drills down in the matrix.`,incorrects_explanation:``,referencies:`Microsoft Learn – Change how visuals interact in a Power BI report (https://learn.microsoft.com/power-bi/create-reports/service-reports-visual-interactions)`},375:{question:`You are creating a Power BI model to analyze inventory. You load data into three tables named Date, Product, and Inventory. The Inventory table relates to the Date and Product tables by using one-to-many relationships. Inventory data is recorded daily with no exceptions. The correct inventory quantity for a given product in a month is the last recorded value for that month.

You need to write a DAX measure that will show the correct inventory value when a user analyzes inventory by year, month, or date.

How should you complete the measure? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.

Last Inventory Count =
[Box 1] (
    SUM ( 'Inventory'[QuantityAvailable] ),
    [Box 2] ( 'Date'[Date] )
)`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`AllSelected`,2:`Calculate`,3:`CalculateTable`},"Box 2":{1:`LastDate`,2:`LastNonBlankValue`,3:`Max`}},answer_image:`image/PL-300/PL-300-options-375.png`},answer:{"Box 1":`2`,"Box 2":`1`},alert:``,explanation:`Inventory is a semi-additive measure: it must not be summed over time, but taken at the last date of the period. LASTDATE('Date'[Date]) returns the last date in the current filter context (of the year, month or day), and CALCULATE evaluates the sum of quantity only for that date.

Last Inventory Count =
CALCULATE (
    SUM ( 'Inventory'[QuantityAvailable] ),
    LASTDATE ( 'Date'[Date] )
)

Because data is recorded every day, the last date of the period always has values. LASTNONBLANKVALUE requires two arguments, MAX returns a scalar that cannot be used directly as a filter here, and ALLSELECTED/CALCULATETABLE do not return the measure value.`,incorrects_explanation:``,referencies:`Microsoft Learn – LASTDATE function (DAX) (https://learn.microsoft.com/dax/lastdate-function-dax)
Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/dax/calculate-function-dax)`},376:{question:`You create a Power BI dataset that contains the table shown in the following exhibit.

image/PL-300/PL-300-options-376.png

You need to make the table available as an organizational data type in Microsoft Excel.

How should you configure the properties of the table? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"Row label":{1:`Cost Center`,2:`Headcount`,3:`ID`,4:`Name`},"Key column":{1:`Cost Center`,2:`Headcount`,3:`ID`,4:`Name`},"Is featured table":{1:`No`,2:`Yes`}}},answer:{"Row label":`4`,"Key column":`3`,"Is featured table":`2`},alert:`The original had Cost Center as Row label (it seems to be just the default value in the image). The row label must be the most descriptive column of the business unit, Name; ID as the key and Yes are kept.`,explanation:`To expose a table as an organizational data type in Excel, set Is featured table to Yes.

The Row label is the friendly value shown in the Excel cell and used to identify the row, so it should be the most descriptive column for a business unit: Name. The Key column must contain unique, non-blank values to match rows: ID.`,incorrects_explanation:``,referencies:`Microsoft Learn – Set featured tables in Power BI Desktop for Excel (https://learn.microsoft.com/power-bi/collaborate-share/service-create-excel-featured-tables)
Microsoft Learn – Access Power BI featured tables in Excel organization data types (https://learn.microsoft.com/power-bi/collaborate-share/service-excel-featured-tables)`},377:{question:`You use Power Query Editor to preview the data shown in the following exhibit.

image/PL-300/PL-300-options-377-1.png

You need to clean and transform the query so that all the rows of data are maintained, and error values in the discount column are replaced with a discount of 0.05. The solution must minimize administrative effort.

Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-377-2.png`,answers:{1:`For the discount column, change Data Type to Whole Number.`,2:`Select the price column.`,3:`Select the discount column.`,4:`Select Replace Errors to replace each error value with 0.05.`,5:`For the discount column, change Data Type to Decimal Number.`}},answer:[`3`,`4`,`5`],alert:``,explanation:`First select the discount column, then use Replace Errors to substitute every error value with 0.05 (all rows are kept). Finally, set the column's data type (currently Any) to Decimal Number, because the discounts are fractional values such as 0.08.`,incorrects_explanation:`• A: Whole Number would round the fractional discounts (0.08 → 0).
• B: The errors are in the discount column, not in price.`,referencies:`Microsoft Learn – Dealing with errors in Power Query (https://learn.microsoft.com/power-query/dealing-with-errors)
Microsoft Learn – Data types in Power Query (https://learn.microsoft.com/power-query/data-types)`},378:{question:`You have a query named All Sales that imports sales data into a Power BI model. You plan to create a star schema by separating columns into separate queries and performing further transformations.

The solution must meet the following requirements:

• Use All Sales as the source for three other queries named Sales Fact, Product Dimension, and Customer Dimension.
• Minimize maintenance effort.

What should you do to create the Sales Fact query, and for which query should you clear Enable load? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"To create Sales Fact":{1:`Duplicate the All Sales query.`,2:`Duplicate the Customer Dimension query.`,3:`Reference the All Sales query.`,4:`Reference the Customer Dimension query.`},"Clear Enable data load for":{1:`All Sales`,2:`Customer Dimension`,3:`Product Dimension`,4:`Sales Fact`}},answer_image:`image/PL-300/PL-300-options-378.png`},answer:{"To create Sales Fact":`3`,"Clear Enable data load for":`1`},alert:``,explanation:`Referencing All Sales creates a new query whose source is the output of All Sales. Any change made to All Sales (data source, shared cleanup steps) automatically flows to Sales Fact, Product Dimension, and Customer Dimension, which minimizes maintenance. Duplicating would copy all the steps into independent queries that must be maintained separately.

All Sales is only a staging query. Clearing Enable load for it keeps it out of the model (avoiding a redundant wide table), while the three derived queries are still loaded.`,incorrects_explanation:``,referencies:`Microsoft Learn – Referencing Power Query queries (https://learn.microsoft.com/en-us/power-bi/guidance/power-query-referenced-queries)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},379:{question:`You have a Power BI model that contains the following data.

image/PL-300/PL-300-options-379.png

The Date table relates to the Sales table by using the Date columns. The model contains the following DAX measure.

Total Sales = SUM(Sales[Sale])

You need to create another measure named Previous Quarter to display the sales one quarter before the selected period.

Which DAX calculation should you use?`,options:{type:`single`,answers:{A:`CALCULATE([Total Sales], DATEADD('Date'[Date], -1, QUARTER))`,B:`CALCULATE([Total Sales], DATESQTD('Date'[Date]))`,C:`TOTALQTD([Total Sales], 'Date'[Date])`,D:`CALCULATE([Total Sales], PARALLELPERIOD('Date'[Date], 1, QUARTER))`}},answer:`A`,alert:``,explanation:`DATEADD('Date'[Date], -1, QUARTER) shifts the dates in the current filter context back by one quarter. Used as a filter argument of CALCULATE, it evaluates [Total Sales] for the period one quarter before the selected period.`,incorrects_explanation:`• B: DATESQTD returns the quarter-to-date dates of the current quarter, not the previous quarter.
• C: TOTALQTD is shorthand for CALCULATE(expr, DATESQTD(dates)); it returns quarter-to-date of the current quarter.
• D: PARALLELPERIOD with a positive interval (1) shifts forward to the next quarter; -1 would be needed.`,referencies:`Microsoft Learn – DATEADD function (DAX) (https://learn.microsoft.com/en-us/dax/dateadd-function-dax)
Microsoft Learn – PARALLELPERIOD function (DAX) (https://learn.microsoft.com/en-us/dax/parallelperiod-function-dax)
Microsoft Learn – DATESQTD function (DAX) (https://learn.microsoft.com/en-us/dax/datesqtd-function-dax)`},380:{question:`You have a Power BI report that contains the table visual shown in the following exhibit.

image/PL-300/PL-300-options-380-1.png

You need to modify the visual to display as shown in the following exhibit.

image/PL-300/PL-300-options-380-2.png

How should you configure the visual? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{Type:{1:`Matrix`,2:`Multi-row card`,3:`Table`},Format:{1:`Set Rows subtotals to Off.`,2:`Set Stepped layout to Off.`,3:`Set Switch values to rows to On.`}}},answer:{Type:`1`,Format:`3`},alert:``,explanation:`The target layout pivots the data: dates become column headers and the measures (Total Cost, Total Sales) become row headers. Pivoting dates into columns requires a Matrix visual (OrderDate in Columns, both measures in Values).

By default a matrix shows multiple values side by side on columns. Turning on Switch values to rows (labelled Show on rows in newer versions, in the Values card) places each measure on its own row.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create a matrix visual in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/desktop-matrix-visual)`},381:{question:`You have a Power BI report that contains the fields shown in the following exhibit.

image/PL-300/PL-300-options-381.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"To replace all the implicit DAX measures used in the visual, [answer choice] must be created.":{1:`one explicit measure`,2:`two explicit measures`,3:`three explicit measures`},"To change how the Product Cost field is aggregated in additional visuals, you must change the [answer choice].":{1:`data category`,2:`data type`,3:`DAX expression`,4:`Summarization setting`}}},answer:{"To replace all the implicit DAX measures used in the visual, [answer choice] must be created.":`2`,"To change how the Product Cost field is aggregated in additional visuals, you must change the [answer choice].":`4`},alert:``,explanation:`The visual uses two implicit measures: Sum of Sales Amount and Sum of Product Cost (Year on the X-axis is just a grouping column). Replacing them requires two explicit measures, for example Total Sales = SUM(SalesDetails[Sales Amount]) and Total Cost = SUM(SalesDetails[Product Cost]).

The default aggregation applied when a numeric column is added to new visuals is controlled by the column's Summarization property (Column tools tab or Properties pane), e.g. Sum, Average, Count, or Don't summarize.`,incorrects_explanation:``,referencies:`Microsoft Learn – Tutorial: Create your own measures in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-tutorial-create-measures)
Microsoft Learn – Work with aggregates (sum, average, and so on) in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/service-aggregates)`},382:{question:`You have a Power BI dataset that contains quarterly sales performance data. You need to enable managers to review the data in a format that meets the following requirements:

• Is optimized for printing.
• Renders data in Microsoft Excel, Word, PowerPoint, and PDF formats.

What should you create?`,options:{type:`single`,answers:{A:`a paginated report`,B:`a template app`,C:`an interactive report`,D:`a dashboard`}},answer:`A`,alert:``,explanation:`Paginated reports are pixel-perfect, page-oriented reports designed for printing and PDF generation. They can be exported to PDF, Excel, Word, PowerPoint, CSV, XML, MHTML, and image formats, which satisfies both requirements.`,incorrects_explanation:`• B: A template app is a way to package and distribute content, not a print-optimized report format.
• C: Interactive Power BI reports are designed for on-screen exploration and cannot be exported to Word.
• D: Dashboards are single-page monitoring canvases with no print layout control or Word export.`,referencies:`Microsoft Learn – What are paginated reports in Power BI? (https://learn.microsoft.com/en-us/power-bi/paginated-reports/paginated-reports-report-builder-power-bi)
Microsoft Learn – Export reports from Power BI to other formats (https://learn.microsoft.com/en-us/power-bi/consumer/end-user-export)`},383:{question:`You are configuring a Power BI report for accessibility as shown in the following exhibit.

image/PL-300/PL-300-options-383.png

You need to change the default colors of all three visuals to make the report more accessible to users who have color vision deficiency.

Which two settings should you configure in the Customize theme window? Each correct answer presents part of the solution.

NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`First-level elements colors`,B:`Theme colors`,C:`Divergent colors`,D:`Sentiment colors`}},answer:[`C`,`D`],alert:`The original indicated B and C (Theme colors and Divergent colors). The default colors of the KPI (green/red) and the waterfall (increase/decrease) come from Sentiment colors, and the gradient of the table from Divergent colors, so the most defensible answer is C and D.`,explanation:`The three visuals use colors that come from two specific theme palettes. The KPI visual (green when the goal is met, red when it is not) and the waterfall chart (green Increase, red Decrease) use the Sentiment colors (good / neutral / bad). The red/green pairing is the classic problem for color vision deficiency.

The table uses a conditional-formatting color gradient, whose default minimum/center/maximum colors come from the Divergent colors in the theme.

Changing Sentiment colors and Divergent colors to a color-blind-safe palette therefore changes the default colors of all three visuals.`,incorrects_explanation:`• A: First-level elements colors affect text, backgrounds and other non-data report elements, not the data colors of these visuals.
• B: Theme colors define the categorical data palette (series/categories); the KPI, waterfall increase/decrease and gradient colors shown come from the sentiment and divergent palettes.`,referencies:`Microsoft Learn – Use report themes in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes)
Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports)`},384:{question:`You have a Power BI semantic model that contains the data sources shown in the following table.

image/PL-300/PL-300-options-384-1.png

You need to configure the privacy levels of the data sources. What should you configure for each data source? To answer, select the appropriate options in the answer area.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-384-2.png`,answers:{"Employee review data":{1:`None`,2:`Organizational`,3:`Private`,4:`Public`},"Sales opportunities":{1:`None`,2:`Organizational`,3:`Private`,4:`Public`}}},answer:{"Employee review data":`3`,"Sales opportunities":`2`},alert:``,explanation:`Private is for sensitive or confidential data: a private source can't be folded with (shared with) any other data source, including other private sources. This matches Employee review data.

Organizational limits visibility to a trusted group inside the organization; it can be combined with other organizational and public sources but is not exposed publicly. This matches Sales opportunities, which must only be available internally.`,incorrects_explanation:``,referencies:`Microsoft Learn – Power BI Desktop privacy levels (https://learn.microsoft.com/en-us/power-bi/enterprise/desktop-privacy-levels)`},385:{question:`You have a Power BI report that contains a table visual with a measure named Revenue. The Revenue measure returns values within a range of 0 to 5.

You need to format the visual so that the Revenue column displays a specific background color based on the value range shown in the following table.

image/PL-300/PL-300-options-385-1.png

Which three actions should you perform in sequence in Power BI Desktop? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-385-2.png`,answers:{1:`Open the Font color dialog for the Revenue column.`,2:`Set Format style to Field value.`,3:`Open the Background color dialog for the Revenue column.`,4:`Set Format style to Rules.`,5:`Add and configure a new rule for each value range.`}},answer:[`3`,`4`,`5`],alert:``,explanation:`The requirement is a background color, so you open the Background color conditional formatting dialog for Revenue (not Font color). Because each color applies to a discrete value range, the Format style must be Rules (Field value would require a measure returning the color code). Finally, you add one rule per range (=0, >0 and <=2, >2 and <=3, >3 and <=4, >4) with its color.`,incorrects_explanation:``,referencies:`Microsoft Learn – Apply conditional formatting in tables and matrixes (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting)`},386:{question:`You are using Power Query Editor to preview the data in a column named Max Temp. The column statistics and value distribution are shown in the following exhibit.

image/PL-300/PL-300-options-386-1.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-386-2.png`,answers:{"The value that occurs most frequently in the column is [answer choice].":{1:`25`,2:`41`,3:`45`,4:`1431`},"The smallest non-NULL value in the column is [answer choice].":{1:`0`,2:`17`,3:`24`,4:`33`}}},answer:{"The value that occurs most frequently in the column is [answer choice].":`3`,"The smallest non-NULL value in the column is [answer choice].":`3`},alert:``,explanation:`In the Value distribution chart the tallest bar (the leftmost one) is labelled 45, so 45 is the most frequent value.

The Column statistics pane shows Min = 24. Empty (null) values are counted separately and are not considered by Min, so 24 is the smallest non-null value. 0 is wrong because the Zero count is 0.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},387:{question:`You have a semantic model that has the permissions shown in the following exhibit.

image/PL-300/PL-300-options-387-1.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Users in the finance group can [answer choice] the semantic model.":{1:`assign sensitivity labels to`,2:`use Analyze in Excel with`,3:`delete`},"Users in the corp group can [answer choice] the semantic model.":{1:`grant the Build permission for`,2:`grant the Read permission for`,3:`remove a table from`}},answer_image:`image/PL-300/PL-300-options-387-2.png`},answer:{"Users in the finance group can [answer choice] the semantic model.":`2`,"Users in the corp group can [answer choice] the semantic model.":`2`},alert:`The answer is kept. The explanation has been corrected: Analyze in Excel requires the Build permission (not only Read), which the finance group has.`,explanation:`Finance has Read and Build. Analyze in Excel connects to the semantic model to build new PivotTables, which requires Build permission, so finance users can use it. Assigning sensitivity labels or deleting the model requires workspace contributor/member/admin rights, not item permissions.

Corp has Read, Reshare, and Build. Reshare lets a user share the semantic model with other people, which grants them Read access. Removing a table would require write permission on the model.`,incorrects_explanation:``,referencies:`Microsoft Learn – Semantic model permissions (https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-permissions)
Microsoft Learn – Build permission for shared semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-build-permissions)
Microsoft Learn – Analyze in Excel (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-analyze-in-excel)`},388:{question:`You have a Microsoft 365 subscription that contains the resources shown in the following table.

image/PL-300/PL-300-options-388.png

You create a new dashboard that uses row-level security (RLS) filters. You define a new role named Consultants.

To which resource can you assign the Consultants role?`,options:{type:`single`,answers:{A:`Group2`,B:`Team1`,C:`Sales reports`,D:`Group1`}},answer:`A`,alert:`The original indicated C (the Sales reports workspace), but an RLS role is assigned to users or groups, not to a workspace. Microsoft 365 groups (Group1, Team1) are not supported as members of RLS roles; the mail-enabled group Group2, which contains all the consultants, is the correct answer.`,explanation:`RLS role membership is managed in the Power BI service on the semantic model's Security page. Members can be individual users, security groups, or distribution (mail-enabled) groups. Microsoft 365 groups are not supported as RLS role members.

Group2 is a mail-enabled group that contains all the consultants, so it is the resource to which the Consultants role can be assigned.`,incorrects_explanation:`• B: Team1 is backed by a Microsoft 365 group (not supported for RLS) and contains all employees, not only consultants.
• C: Sales reports is a workspace. RLS roles are assigned to users or groups, not to workspaces; the workspace is only where the semantic model lives.
• D: Group1 is a Microsoft 365 group, which can't be added as a member of an RLS role.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)`},389:{question:`You have a Power BI report that contains the table shown in the following exhibit.

image/PL-300/PL-300-options-389.png

The table contains conditional formatting that shows which stores are above, near, or below the monthly quota for returns. You need to ensure that the table is accessible to consumers of reports who have color vision deficiency.

What should you do?`,options:{type:`single`,answers:{A:`Add alt text that lists the values in the table.`,B:`Change the icons to use a different shape for each color.`,C:`Remove the icons and use red, yellow, and green background colors instead.`,D:`Move the conditional formatting icons to a tooltip report.`}},answer:`B`,alert:``,explanation:`The icons currently differ only by color (red, yellow, green circles). Accessibility guidance says color must not be the only way to convey information. Using an icon set where each status has a different shape (for example, a symbol or arrow set) conveys the status through shape as well as color.`,incorrects_explanation:`• A: Alt text is read by screen readers; it doesn't help sighted users who can't distinguish the colors.
• C: Background colors still rely on color alone (and red/green is the hardest pair for many users).
• D: Moving the icons to a tooltip hides them and still relies on color only.`,referencies:`Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports)
Microsoft Learn – Apply conditional formatting in tables and matrixes (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting)`},390:{question:`You have a Power BI semantic model that contains a table named Opportunity. The Opportunity table contains a column named Qualification. The Qualification column contains values between 0 and 1.

You need to build a new measure to score the opportunities on a scale of low, medium, and high.

How should you complete the DAX formula? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.

Sales Qualification =
IF(
    'Opportunity'[Qualification] < 0.5,
    "Low",
    [Box 1] (
        'Opportunity'[Qualification] > 0.7,
        [Box 2],
        [Box 3]
    )
)`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`ELSE`,2:`IF`,3:`IF.EAGER`,4:`OR`},"Box 2":{1:`HIGH`,2:`LOW`,3:`MEDIUM`},"Box 3":{1:`HIGH`,2:`LOW`,3:`MEDIUM`}}},answer:{"Box 1":`2`,"Box 2":`1`,"Box 3":`3`},alert:``,explanation:`A nested IF classifies the value: below 0.5 is Low; otherwise a second IF tests > 0.7 and returns High when true, and Medium for the remaining values (0.5 to 0.7).

Sales Qualification =
IF(
    'Opportunity'[Qualification] < 0.5,
    "Low",
    IF(
        'Opportunity'[Qualification] > 0.7,
        "High",
        "Medium"
    )
)

ELSE is not a DAX function, IF.EAGER would work but is not needed, and OR does not return a value.`,incorrects_explanation:``,referencies:`Microsoft Learn – IF function (DAX) (https://learn.microsoft.com/en-us/dax/if-function-dax)`},391:{question:`You have a Power BI report that contains a table visual. The visual contains a column named ColumnA. The column contains whole numbers ranging from 1 to 20.

You need to use conditional formatting to meet the following requirements:

• Visually compare the values without having to read the text containing the number.
• Show a different format for each distinct value.
• Hide the numeric value of ColumnA.
• Minimize development effort.

Which formatting should you use?`,options:{type:`single`,answers:{A:`background color`,B:`font color`,C:`icons`,D:`data bars`}},answer:`D`,alert:``,explanation:`Data bars draw a bar whose length is proportional to the value, so each of the 20 values gets a distinct, directly comparable bar without any rules to configure. The data bars dialog has a Show bar only option that hides the number itself.`,incorrects_explanation:`• A: Background color doesn't hide the number, and 20 gradient shades are hard to compare.
• B: Font color keeps the number visible and is hard to compare across 20 values.
• C: Icon sets have only a few icons; a different icon for each of 20 values would require many custom rules.`,referencies:`Microsoft Learn – Apply conditional formatting in tables and matrixes (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting)`},392:{question:`You have a folder that contains 50 JSON files. You need to use Power BI Desktop to make the metadata of the files available as a single semantic model. The solution must NOT store the data of the JSON files.

Which type of data source should you use, and which transformation should you perform? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"Data source type":{1:`Folder`,2:`JSON`,3:`Text/CSV`},Transformation:{1:`Combine the files of the Content column.`,2:`Delete the Attribute column.`,3:`Delete the Content column.`,4:`Expand the Attribute column.`}},answer_image:`image/PL-300/PL-300-options-392.png`},answer:{"Data source type":`1`,Transformation:`3`},alert:``,explanation:`The Folder connector returns one row per file with metadata columns (Name, Extension, Date accessed/modified/created, Attributes, Folder Path) plus a Content column holding each file's binary.

Removing the Content column keeps only the metadata, so the file contents are not stored in the model. Combining or expanding would bring file data or extra attributes in; the JSON connector reads a single file's content.`,incorrects_explanation:``,referencies:`Microsoft Learn – Folder connector (https://learn.microsoft.com/en-us/power-query/connectors/folder)
Microsoft Learn – Combine files overview (https://learn.microsoft.com/en-us/power-query/combine-files-overview)`},393:{question:`You have a Power BI semantic model named Model1. You need to create a measure that will display the sales result for blue units. The solution must maintain the existing filter.

How should you complete the DAX expression? To answer, select the appropriate options in the answer area.

NOTE: Each correct selection is worth one point.

Sales =
[Box 1] (
    [Sales],
    [Box 2] ('Unit'[Color] = "blue")
)`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`CALCULATE`,2:`CALCULATETABLE`,3:`MAX`,4:`SUM`},"Box 2":{1:`CROSSFILTER`,2:`FILTER`,3:`ISFILTERED`,4:`KEEPFILTERS`}}},answer:{"Box 1":`1`,"Box 2":`4`},alert:``,explanation:`CALCULATE evaluates [Sales] in a modified filter context. A boolean filter argument such as 'Unit'[Color] = "blue" normally replaces any existing filter on 'Unit'[Color]. Wrapping it in KEEPFILTERS intersects the new filter with the existing one, so the current filter context is maintained.

Sales =
CALCULATE(
    [Sales],
    KEEPFILTERS('Unit'[Color] = "blue")
)`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – KEEPFILTERS function (DAX) (https://learn.microsoft.com/en-us/dax/keepfilters-function-dax)`},394:{question:`You have a Power BI semantic model named Model1 that contains two tables named DimDate and FactSales. There is an active relationship between DimDate and FactSales. DimDate is marked as the date table.

FactSales contains the following data.

Date | Sales amount
May 9, 2024 | 10
May 9, 2023 | 15
May 1, 2023 | 20
May 29, 2023 | 25

Model1 contains the following measure:

Previous Year Sales = CALCULATE([Sales Amount], PREVIOUSYEAR('Date'[Date]))

You have a report that uses Model1. The report has a single report page that has a page-level filter set to May 9, 2024. The result of the Previous Year measure is displayed in a card visual.

Which value appears in the card visual?`,options:{type:`single`,answers:{A:`10`,B:`15`,C:`35`,D:`60`}},answer:`D`,alert:`The original indicated B (15), as if the measure used SAMEPERIODLASTYEAR. The measure in the exhibit uses PREVIOUSYEAR, which returns the whole previous year (2023), so the result is 15 + 20 + 25 = 60 (D).`,explanation:`The measure uses PREVIOUSYEAR, not SAMEPERIODLASTYEAR. PREVIOUSYEAR returns all the dates of the previous calendar year relative to the last date in the current context. With the filter on May 9, 2024, it returns every date of 2023.

All three 2023 rows are therefore included: 15 + 20 + 25 = 60.`,incorrects_explanation:`• A: 10 is the sales for the filtered date itself (May 9, 2024).
• B: 15 (May 9, 2023 only) would be the result of SAMEPERIODLASTYEAR, not PREVIOUSYEAR.
• C: 35 doesn't correspond to the whole of 2023 or to a single parallel date.`,referencies:`Microsoft Learn – PREVIOUSYEAR function (DAX) (https://learn.microsoft.com/en-us/dax/previousyear-function-dax)
Microsoft Learn – SAMEPERIODLASTYEAR function (DAX) (https://learn.microsoft.com/en-us/dax/sameperiodlastyear-function-dax)`},395:{question:`You use Power BI Desktop to import two tables named Customer and Contacts.

The Customer table contains the following columns:

• CustomerName
• Customer ID
• Website

The Contacts table contains the following columns:

• Contact ID
• Contact Email
• Contact Name
• Customer Name

A web-based contact form is used to fill the Contacts table. The data is not sanitized. You need to create a merge for the Customer and Contacts tables.

What should you do?`,options:{type:`single`,answers:{A:`Disable fuzzy matching.`,B:`Enable fuzzy matching.`,C:`Set Join Kind to Left Outer.`,D:`Set Join Kind to Full Outer.`}},answer:`B`,alert:``,explanation:`The only common key is the customer name, and the Contacts values are typed freely in a web form, so they will contain typos, casing and spacing differences. An exact-match merge would miss many rows. Fuzzy matching compares text by similarity (with a configurable threshold and options such as ignore case) and can join values that are not exactly identical.`,incorrects_explanation:`• A: Exact matching is the default and fails on unsanitized text.
• C: The join kind only controls which rows are kept; it doesn't help match inconsistent values.
• D: Same as C: changing the join kind doesn't solve the matching problem.`,referencies:`Microsoft Learn – Fuzzy merge (https://learn.microsoft.com/en-us/power-query/merge-queries-fuzzy-match)
Microsoft Learn – Merge queries overview (https://learn.microsoft.com/en-us/power-query/merge-queries-overview)`},396:{question:`You have a Fabric tenant that hosts the semantic models shown in the following table.

image/PL-300/PL-300-options-396.png

The auto date/time option for the model is enabled.

You need to reduce the size of the model while maintaining the ability to analyze product sales by month and quarter.

Which two actions should you perform? Each correct answer presents part of the solution.

NOTE: Each correct answer is worth one point.`,options:{type:`multiple`,answers:{A:`Create a Date table and select Mark as Date Table.`,B:`Disable the auto date/time option.`,C:`Remove the relationship between the Product table and the Sales table.`,D:`Disable the load on the Date table.`,E:`Create a relationship between the Date table and the Sales table.`}},answer:[`A`,`B`],alert:`The original indicated B and E. The exhibit shows that the model only has the Product and Sales tables, with no Date table, so it must be created (A) before it can be related. The most defensible combination is A and B, although the relationship will also have to be created.`,explanation:`With auto date/time enabled, Power BI creates a hidden date table for each date column. Sales has three date columns (Order Date, Ship Date, Delivered Date), so three hidden tables increase the model size. Disabling auto date/time removes them.

To keep analysis by month and quarter, the model needs its own date table. The exhibit shows that the model has no Date table yet, so you must create one (and mark it as a date table); it is then related to Sales on Order Date.`,incorrects_explanation:`• C: Removing the Product–Sales relationship breaks analysis by product and doesn't reduce size meaningfully.
• D: There is no Date table in the model, and a date table that isn't loaded can't be used for analysis.
• E: There is no Date table in the model to relate; one must be created first.`,referencies:`Microsoft Learn – Auto date/time guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/auto-date-time)
Microsoft Learn – Create date tables in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables)
Microsoft Learn – Set and use date tables in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-date-tables)`},397:{question:`You have a semantic model. You need to configure row-level security (RLS) to restrict data access for users that have the Viewer permissions.

Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-397.png`,answers:{1:`Publish the semantic model.`,2:`From the Power BI service, assign the new RLS role to the users.`,3:`From Microsoft Power BI Desktop, create a new RLS role by using a DAX filter.`,4:`Assign the users the Contributor role for the Power BI workspace.`}},answer:[`3`,`1`,`2`],alert:`The original had "Assign the Contributor role of the workspace" as the third step, which contradicts its own explanation: RLS does not apply to Contributors. The correct third step is to assign the new RLS role to the users from the Power BI service.`,explanation:`RLS roles and their DAX filter expressions are defined in Power BI Desktop. The model is then published to the Power BI service, where users or groups are added to the role from the semantic model's Security page.

Assigning the Contributor workspace role is wrong: Admin, Member, and Contributor users have edit rights on the semantic model and RLS does not apply to them. RLS only restricts users with Viewer (read) access.`,incorrects_explanation:``,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Roles in workspaces (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},398:{question:`You have a semantic model named Model1 that contains sales data. You need to ensure that Model1 is refreshed on the first day of each month to include last month's sales data.

What should you configure?`,options:{type:`single`,answers:{A:`an on-premises data gateway`,B:`a Microsoft Power Automate flow`,C:`an incremental refresh`,D:`a scheduled refresh`}},answer:`D`,alert:`D is kept, but the original explanation said that scheduled refresh allows choosing the day of the month; currently it only supports a daily or weekly frequency. A Power Automate flow with monthly recurrence would also be valid.`,explanation:`Scheduled refresh in the Power BI service runs refreshes automatically at configured times. It is the native, lowest-effort way to refresh Model1 on a recurring schedule.

Note: the built-in scheduler offers daily or weekly frequencies with time slots. A refresh only on day 1 of each month would be scheduled daily or weekly, or triggered by a Power Automate flow. Among the options, a scheduled refresh is the expected answer.`,incorrects_explanation:`• A: A gateway only provides connectivity to on-premises sources; it doesn't schedule anything.
• B: A Power Automate flow can trigger a refresh on a recurrence, but it's an extra component compared to the native scheduled refresh.
• C: Incremental refresh defines which partitions to refresh, not when the refresh runs.`,referencies:`Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh)
Microsoft Learn – Incremental refresh and real-time data for semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview)`},399:{question:`You use Power Query Editor to review the query shown in the following exhibit.

image/PL-300/PL-300-options-399.png

You need to ensure that each row contains the correct region. Which column should you select, and which action should you perform? To answer, select the appropriate options in the answer area.`,options:{type:`hotspot`,subtype:`table`,answers:{Column:{1:`Jan-24`,2:`Region`,3:`State`},Action:{1:`Fill down.`,2:`Fill up.`,3:`Replace the values.`,4:`Unpivot the column.`}}},answer:{Column:`2`,Action:`1`},alert:``,explanation:`Region contains New England only in the first row; the following rows (Maine, Massachusetts, New York) are null. Fill down on the Region column replaces each null with the last non-null value above it, so every row gets its region.

Fill up would copy values from below (there are none), Replace values would require hard-coding each value, and Unpivot changes the table shape.`,incorrects_explanation:``,referencies:`Microsoft Learn – Fill values in a column (https://learn.microsoft.com/en-us/power-query/fill-values-column)`},400:{question:`You have a Power BI semantic model that contains the following tables.

image/PL-300/PL-300-options-400.png

You need to configure the storage mode of the Customer and Geography tables to optimize query performance. What should you configure for each table? To answer, select the appropriate options in the answer area.`,options:{type:`hotspot`,subtype:`table`,answers:{Customer:{1:`DirectQuery`,2:`Dual`,3:`Import`},Geography:{1:`DirectQuery`,2:`Dual`,3:`Import`}}},answer:{Customer:`2`,Geography:`2`},alert:`The requirement in the original question text has not been preserved in the PDF; it has been assumed to be optimizing query performance, as the explanation indicates.`,explanation:`Customer is a dimension related to both a DirectQuery fact table (Sales) and an Import fact table (Survey Response). Setting it to Dual lets the engine use the cached copy when queried with Survey Response and query the source when combined with Sales, avoiding limited cross-source-group relationships.

Geography filters facts through Customer. Setting it to Dual too keeps Geography in the same source group as Customer for both query paths (Import and DirectQuery), so the whole snowflake works efficiently with either fact table.`,incorrects_explanation:``,referencies:`Microsoft Learn – Manage storage mode in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode)
Microsoft Learn – Use composite models in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-composite-models)`},401:{question:`You have a Fabric workspace that contains the items shown in the following table. (Exhibit not available in the source.)

You need to make content available to the management department and the accounting department at your company. The solution must meet the following requirements:

• The management department must have view access to the Headcount and Department Expenses reports.
• The management department must NOT be able to view any other current or future reports.
• The management department must NOT be able to build new reports by using the semantic models.
• The accounting department must only be able to view the Company Expenses report.
• The accounting department must be able to build new reports by using the Expenses semantic model.

The solution must follow the principle of least privilege and minimize administrative effort.

How should you make the content available to the users in each department? To answer, select the appropriate options in the answer area. (Answer area not available in the source.)

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"Management department":{1:`Publish an app (audience containing only the Headcount and Department Expenses reports, without Build permission).`},"Accounting department":{1:`Share the Company Expenses report and allow recipients to build content with the associated (Expenses) semantic model.`}}},answer:{"Management department":`1`,"Accounting department":`1`},alert:`The original assigned the accounting department the Viewer role of the workspace (and even talked about management users), which would give it access to all the reports and contradicts the requirements. The least-privilege solution is to share the Company Expenses report with the Build permission. The images and the options are not available, so confidence is low.`,explanation:`Management: an app (or app audience) exposes only the reports you include, so managers see Headcount and Department Expenses but no other current or future workspace content. Build permission on the semantic models is not granted unless you explicitly allow it. A workspace role would expose every item in the workspace.

Accounting: workspace Viewer would show all reports, violating "only the Company Expenses report". Sharing the Company Expenses report directly, with the option that lets recipients build content with the underlying semantic model, grants Read on that report plus Build on the Expenses semantic model, which is least privilege.`,incorrects_explanation:``,referencies:`Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps)
Microsoft Learn – Share Power BI reports and dashboards with coworkers and others (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-share-dashboards)
Microsoft Learn – Roles in workspaces (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},402:{question:`You have a semantic model named Model1. You need to ensure that users can verify that the data in Model1 meets corporate standards.

What should you do?`,options:{type:`single`,answers:{A:`Promote Model1.`,B:`Create an image of Model1.`,C:`Apply a sensitivity label to Model1.`,D:`Certify Model1.`}},answer:`D`,alert:``,explanation:`Certification is the formal endorsement level: only authorized reviewers defined by the Fabric administrator can certify an item, and it indicates that the content meets the organization's quality standards and is reliable and authoritative. Users see the Certified badge on Model1.`,incorrects_explanation:`• A: Promotion is an informal endorsement that any item owner/contributor can apply; it doesn't attest to corporate standards.
• B: An image of the model has no role in validating data quality.
• C: Sensitivity labels classify and protect data; they don't indicate quality or compliance with standards.`,referencies:`Microsoft Learn – Endorse your content (https://learn.microsoft.com/en-us/fabric/fundamentals/endorsement-promote-certify)
Microsoft Learn – Endorsement overview (https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview)`},403:{question:`You have the Performance analyzer results shown in the following exhibit. (Exhibit not available in the source.)

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic. (Answer area not available in the source.)

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"The visual that takes the longest to load":{1:`August 2024 Active User %`},"The visual that waits the longest for other operations to complete":{1:`August 2024 Active User %`}}},answer:{"The visual that takes the longest to load":`1`,"The visual that waits the longest for other operations to complete":`1`},alert:`The images of the exhibit and the answer area have not been preserved in the PDF; the answer is based only on the original explanation and could not be verified.`,explanation:`In Performance analyzer, the Duration (ms) of each visual is its total load time. According to the original explanation, "August 2024 Active User %" has the highest duration (474 ms), so it is the slowest visual.

The Other category measures the time a visual spends waiting for other operations (for example, other visuals or background processing) before it can run. The same visual shows the largest Other value (286 ms), so it waited the longest.`,incorrects_explanation:``,referencies:`Microsoft Learn – Use Performance Analyzer to examine report element performance (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-performance-analyzer)`},404:{question:`You have a query that contains customer data in Power Query Editor as shown in the following exhibit. (Exhibit not available in the source.)

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic. (Answer area not available in the source.)

NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"The column that contains repeated values":{1:`Customer Name`},"To standardize the phone numbers to 10 digits (removing prefixes)":{1:`Extract the last 12 characters (Extract > Last Characters), then remove the non-digit characters`}}},answer:{"The column that contains repeated values":`1`,"To standardize the phone numbers to 10 digits (removing prefixes)":`1`},alert:`The images of the exhibit and the answer area have not been preserved in the PDF; the answer is based only on the original explanation and could not be verified.`,explanation:`In the column profile, Customer Key and Customer ID show as many distinct values as rows (18,484), so they have no duplicates. Customer Name shows fewer distinct values (18,400) than rows, so some names repeat.

Phone numbers appear in formats such as (11) 500 555-0169 and 717-555-0164. The local number with its separators (###-###-####) always occupies the last 12 characters, so Extract > Last Characters (Text.End) with 12 removes the variable-length prefix. Splitting on ")" would fail for numbers without a prefix.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)
Microsoft Learn – Text.End (https://learn.microsoft.com/en-us/powerquery-m/text-end)`},405:{question:`You have a Power BI semantic model that contains a table named Table1. Table1 runs in Import storage mode. You need to update the model to change the storage mode of Table1 to DirectQuery.

What should you do?`,options:{type:`single`,answers:{A:`Delete Table1, and then add the table to the model again in DirectQuery storage mode.`,B:`From Power Query Editor, duplicate the query for Table1.`,C:`From Model view, change the storage mode of Table1 to DirectQuery.`,D:`Add an aggregation table to the model.`}},answer:`A`,alert:`The original indicated C (change the mode in Model view). Power BI Desktop does not allow switching a table from Import to DirectQuery (only from DirectQuery to Import); the table must be deleted and added again in DirectQuery mode (A).`,explanation:`Power BI Desktop lets you switch a table from DirectQuery (or Dual) to Import, but switching from Import to DirectQuery is not supported: once a table is in Import mode, the Storage mode list doesn't allow you to go back. To get Table1 in DirectQuery you must remove it and add it again (connect to the source) choosing DirectQuery.`,incorrects_explanation:`• B: Duplicating the query creates another Import table; it doesn't change Table1's storage mode.
• C: Changing a table from Import to DirectQuery in Model view is not supported (the change is irreversible in the other direction only).
• D: Aggregation tables accelerate DirectQuery tables; they don't change the storage mode of Table1.`,referencies:`Microsoft Learn – Manage storage mode in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode)`},406:{question:`You have a Power BI semantic model that contains a table. You need to create a Power BI report page that contains two visuals that meet the following requirements:

• Visual 1: Display the distribution of hierarchical data.
• Visual 2: Search and then filter by values.

Which type should you choose for each visual? To answer, drag the appropriate visual types to the correct visuals. Each visual type may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content.

NOTE: Each correct selection is worth one point.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-406.png`,answers:{1:`Gauge`,2:`Slicer`,3:`Smart narrative`,4:`Table`,5:`Treemap`}},answer:{"Visual 1":`5`,"Visual 2":`2`},alert:``,explanation:`A treemap shows hierarchical data as nested rectangles whose size is proportional to the value, making it suited to showing how a whole is distributed across hierarchy levels.

A slicer filters the other visuals on the page and, for list/dropdown slicers, includes a search box to find values before selecting them.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create treemaps in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-treemaps)
Microsoft Learn – Slicers in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-slicers)`},407:{question:`You are creating a Power BI report that will contain multiple visuals. You need to ensure that the report is accessible to users who use a screen reader.

Which two configurations should you perform? Each correct answer presents part of the solution. NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`alt text for each visual`,B:`consistent fonts for each visual`,C:`consistent colors for each visual`,D:`the tab order for each page`,E:`Play Axis for each page`}},answer:[`A`,`D`],alert:``,explanation:`Screen readers cannot interpret charts or images, so they read the alt text of each visual aloud. Adding meaningful alt text describes the content and purpose of every visual.

Screen reader users navigate with the keyboard. Setting a logical tab order on each page (Selection pane > Tab order) makes keyboard navigation follow the way the page is visually read.`,incorrects_explanation:`• B: Consistent fonts help readability for low-vision users but have no effect on what a screen reader announces.
• C: Consistent colors help users with color vision deficiencies; screen readers do not convey color.
• E: Play Axis is a custom visual for animation, not an accessibility setting.`,referencies:`Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports)
Microsoft Learn – Consume Power BI reports by using accessibility features (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-consuming-tools)`},408:{question:`You use Power BI Desktop to create a report named RPT1 that loads data from a Microsoft Excel file named File1. File1 is located in a network share.

File1 is moved to a different folder. When you open RPT1 in Power BI Desktop, you discover that the report displays outdated data.

You need to ensure that the data in File1 refreshes properly. What should you do?`,options:{type:`single`,answers:{A:`Modify the permissions for RPT1.`,B:`Export a PBIDS file.`,C:`Clear the permissions of File1.`,D:`Change the data source.`}},answer:`D`,alert:``,explanation:`RPT1 stores the full path of File1. After the file is moved, that path is no longer valid, so refresh fails and the report keeps showing the last successfully loaded data.

Use Transform data > Data source settings > Change Source (or edit the Source step in Power Query) to point the query to the new location of File1.`,incorrects_explanation:`• A: Permissions on the report file control who can open it, not where it gets its data.
• B: A PBIDS file is a connection shortcut for creating new reports; it does not fix the existing report's connection.
• C: Clearing permissions removes stored credentials; the problem is the path, not authentication.`,referencies:`Microsoft Learn – Data sources in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-sources)
Microsoft Learn – Power BI Desktop data source settings (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-source-settings)`},409:{question:`You have a Power BI report. The report contains a single report page that uses the default theme.

You need to configure the report page to match the formatting shown in the following exhibit.

image/PL-300/PL-300-options-409.png

What should you change on the report page?`,options:{type:`single`,answers:{A:`the wallpaper color only`,B:`the canvas background color only`,C:`the wallpaper color and the canvas background color`,D:`the canvas background image only`}},answer:`A`,alert:`The original gave C (wallpaper and canvas) and described a dark gray background with a white canvas that does not appear in the exhibit: the whole page has a single color. Since with the default theme the canvas background has 100% transparency, only the wallpaper color needs to be changed (A). Medium confidence because the image does not clearly show where the canvas ends.`,explanation:`In the exhibit the whole page, both the canvas and the area around it, has the same solid light purple color. There is no separate white canvas area.

With the default theme, the canvas background is set to 100% transparency, so the wallpaper (the area behind and around the canvas) shows through the canvas. Changing only the wallpaper color gives the whole page that color.

Changing only the canvas background color has no visible effect unless you also lower its transparency, and even then the area around the canvas stays white.`,incorrects_explanation:`• B: The default canvas background is fully transparent and does not cover the area around the canvas, so changing its color alone would not produce the exhibit.
• C: Changing both settings is unnecessary: the page shows one uniform color that the wallpaper alone produces.
• D: The exhibit shows a solid color, not an image.`,referencies:`Microsoft Learn – Format report pages in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-format-report-page)`},410:{question:`You are creating a Power BI report that will show the number of current employees over time. The report will use Import storage mode for all tables.

The employment data will be imported from Azure SQL Database in a monthly snapshot. The data will be stored in a table named Headcount and will contain the following:

• One row per employee for each month the employee is employed
• In each row, a date key that shows the first day of the month of each snapshot

You have a related date table that contains dates for the years 2020 to 2030.

How should you complete the DAX measure? To answer, select the appropriate options in the answer area.

Headcount =
Calculate [Box 1] [Box 2]`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-410.png`,answers:{"Box 1":{1:`(ApproximateDistinctCount('Headcount'[EmployeeKey]),`,2:`(CountRows('Headcount'),`,3:`(Max('Headcount'[EmployeeKey]),`,4:`(Sum('Headcount'[EmployeeKey]),`},"Box 2":{1:`FirstDate('Headcount'[DateKey]))`,2:`LastDate('Date'[Date]))`,3:`LastDate('Headcount'[DateKey]))`,4:`LastNonBlank('Date'[Date]))`}}},answer:{"Box 1":`2`,"Box 2":`3`},alert:``,explanation:`Headcount =
CALCULATE (
    COUNTROWS ( 'Headcount' ),
    LASTDATE ( 'Headcount'[DateKey] )
)

Headcount is a semi-additive measure: for a quarter or a year you want the headcount at the last snapshot of the period, not the sum of all monthly snapshots. Because the table has one row per employee per snapshot, COUNTROWS gives the number of employees once the table is filtered to a single snapshot.

LASTDATE('Headcount'[DateKey]) returns the latest snapshot date that exists in the current filter context. LASTDATE('Date'[Date]) would return the last calendar day of the period (for example 31 December), for which no snapshot exists, so the result would be blank. FIRSTDATE would return the opening headcount, and the LastNonBlank option is incomplete (it needs an expression argument).

ApproximateDistinctCount, MAX and SUM on EmployeeKey do not count the employee rows correctly (SUM and MAX of a key are meaningless).`,incorrects_explanation:``,referencies:`Microsoft Learn – LASTDATE function (DAX) (https://learn.microsoft.com/en-us/dax/lastdate-function-dax)
Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – COUNTROWS function (DAX) (https://learn.microsoft.com/en-us/dax/countrows-function-dax)`},411:{question:`You have a Power BI semantic model that contains the following tables.

image/PL-300/PL-300-options-411.png

You need to define a relationship from FactSales to DimProduct. The solution must ensure the fastest DAX query performance.

Which cardinality should you use?`,options:{type:`single`,answers:{A:`one-to-one`,B:`many-to-many`,C:`many-to-one`,D:`one-to-many`}},answer:`C`,alert:``,explanation:`Product ID is unique in DimProduct, but it repeats in FactSales (product 1 appears twice). Going from FactSales to DimProduct, the relationship is many-to-one (*:1).

A regular many-to-one relationship between a fact table and a dimension table is the standard star schema pattern and gives the best query performance.`,incorrects_explanation:`• A: Product ID is not unique in FactSales, so one-to-one is not possible.
• B: Many-to-many is only needed when neither column is unique, and it creates limited relationships that perform worse.
• D: One-to-many describes the direction from DimProduct to FactSales, not from FactSales to DimProduct.`,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},412:{question:`In Power Query Editor, you have a query named Sales Data that contains the following columns.

image/PL-300/PL-300-options-412.png

You need to create two queries named Product Dimension and Sales Fact based on the Sales Data query. The solution must minimize maintenance effort and the size of the semantic model.

Which two actions should you perform? Each correct answer presents part of the solution. NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Disable the load for the Sales Fact query.`,B:`Reference the Sales Data query to create the new queries.`,C:`Clear Include in report refresh for the Sales Data query.`,D:`Disable the load for the Sales Data query.`,E:`Duplicate the Sales Data query to create the new queries.`}},answer:[`B`,`D`],alert:``,explanation:`Referencing Sales Data creates Product Dimension and Sales Fact as queries that start from the result of Sales Data. Changes to the source or shared steps are made once in Sales Data and flow to both new queries, which minimizes maintenance.

Disabling the load of Sales Data keeps it as a staging query: it is still available to the referencing queries but is not loaded into the model, so the model stores no redundant copy of the data.`,incorrects_explanation:`• A: Sales Fact is the fact table that the report needs; it must be loaded.
• C: Clearing Include in report refresh only affects refresh of that query's own loaded table; it does not reduce model size the way disabling the load does.
• E: Duplicated queries are independent copies, so every change must be repeated in each one, which increases maintenance.`,referencies:`Microsoft Learn – Referencing Power Query queries (https://learn.microsoft.com/en-us/power-bi/guidance/power-query-referenced-queries)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},413:{question:`You have a Power BI data model that imports data from a Microsoft Excel spreadsheet. You use Power Query to load a query that contains both renamed and custom columns.

Later, you attempt to reload the query and receive the following error message:

Expression.Error: The column 'Category' of the table wasn't found.

What are two possible causes of the error? Each correct answer presents a complete solution. NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`The column was removed from the source file.`,B:`The data type of the column was changed.`,C:`The file is no longer in the specified location.`,D:`The column was renamed in the source file.`}},answer:[`A`,`D`],alert:``,explanation:`Power Query steps reference columns by name. If the Category column was deleted or renamed in the source Excel file, the step that references it can no longer find it and raises an Expression.Error saying the column wasn't found.

The fix is to edit the affected steps (for example Changed Type or Renamed Columns) in Power Query Editor so they match the new source schema.`,incorrects_explanation:`• B: A data type change in the source does not remove the column; at worst it produces conversion errors in cells, not a missing-column error.
• C: A moved or missing file produces a DataSource.Error (could not find the file), not a column-level error.`,referencies:`Microsoft Learn – Dealing with errors in Power Query (https://learn.microsoft.com/en-us/power-query/dealing-with-errors)`},414:{question:`You have a Power BI report that contains the visual shown in the following exhibit.

[Exhibit not available in the source PDF: a clustered column chart that compares Current Year and Plan by product.]

You plan to modify the visual by changing the column spacing and adding percent change labels as shown in the following exhibit.

[Exhibit not available in the source PDF: the Current Year columns overlap the Plan columns, and each product shows a percent change label such as -9.1%.]

What should you do? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.

[Answer area not available in the source PDF.]`,options:{type:`hotspot`,subtype:`table`,answers:{"Column spacing":{1:`Adjust the Series overlap setting (Columns > Layout) of the visual`},"Percent change labels":{1:`Turn on data labels for one series (for example Plan) and set a custom label value that uses a percent change measure`}}},answer:{"Column spacing":`1`,"Percent change labels":`1`},alert:`The images of the exhibit, the answer area and the official answer could not be extracted from the PDF. The answer has been reconstructed from the original explanation (Series overlap + custom label with a % change measure); the exact text of the options cannot be verified.`,explanation:`In the target visual the Current Year column overlaps the Plan column for each product. In a clustered column chart this is controlled by the Series overlap setting, which is part of the column layout/spacing options of the visual.

The labels (for example -9.1%) are not the values of either series; they are the percent change between Current Year and Plan. Turn on data labels for a series and, in the data label Value settings, use a custom label field that points to a measure that calculates the percent change.`,incorrects_explanation:``,referencies:`Microsoft Learn – Customize visualization titles, backgrounds, labels, and legends (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-customize-title-background-and-legend)
Microsoft Learn – Tips and tricks for formatting in reports (https://learn.microsoft.com/en-us/power-bi/visuals/service-tips-and-tricks-for-color-formatting)`},415:{question:`You need to create a date table in Power BI that must contain 10 full calendar years, including the current year.

How should you complete the DAX expression? To answer, drag the appropriate values to the correct locations. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content. NOTE: Each correct selection is worth one point.

Date =
var var1 = [Target 1] ( [Target 2] ())
return
[Target 3] (
    DATE(var1 -9, 01, 01),
    DATE(var1, 12, 31)
)`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-415.png`,answers:{1:`CALENDAR`,2:`CALENDARAUTO`,3:`DATE`,4:`EOMONTH`,5:`TODAY`,6:`YEAR`}},answer:{"Target 1":`6`,"Target 2":`5`,"Target 3":`1`},alert:`The original had TODAY in the first box and YEAR in the second, which would give TODAY(YEAR()) and contradicts its own explanation. The correct order according to the answer area is YEAR (outer), TODAY (inner) and CALENDAR.`,explanation:`Date =
VAR var1 = YEAR ( TODAY () )
RETURN
    CALENDAR (
        DATE ( var1 - 9, 01, 01 ),
        DATE ( var1, 12, 31 )
    )

TODAY() returns the current date and YEAR() extracts its year, so var1 holds the current year as an integer.

CALENDAR(start, end) returns a single-column table named Date with a contiguous range of dates. From 1 January of (current year − 9) to 31 December of the current year gives exactly 10 full calendar years.

CALENDARAUTO derives its range from the dates in the model and does not take start and end dates; EOMONTH and DATE are not needed in the empty boxes.`,incorrects_explanation:``,referencies:`Microsoft Learn – CALENDAR function (DAX) (https://learn.microsoft.com/en-us/dax/calendar-function-dax)
Microsoft Learn – YEAR function (DAX) (https://learn.microsoft.com/en-us/dax/year-function-dax)
Microsoft Learn – TODAY function (DAX) (https://learn.microsoft.com/en-us/dax/today-function-dax)`},416:{question:`You publish a semantic model to the Power BI service. The semantic model contains a connection to an on-premises Microsoft SQL Server database.

You attempt to configure a scheduled refresh but cannot select the appropriate on-premises data gateway. You confirm the following with the administrator of the gateway:

• You have the appropriate permissions to use the gateway.
• The data source was created on the gateway.
• The gateway has a status of Running.

What is the most likely reason the gateway is unavailable?`,options:{type:`single`,answers:{A:`The server name in the PBIX file does not match the data source name in the gateway.`,B:`The type of data source is not supported by the on-premises data gateway.`,C:`The data source is configured to use single sign-on (SSO).`,D:`The credentials for the data source are invalid.`}},answer:`A`,alert:``,explanation:`The Power BI service maps a semantic model's data sources to gateway data sources by matching the connection details (server and database names). If the PBIX uses a different server name (for example an IP address, a FQDN or an alias) than the one defined on the gateway, no match is found and the gateway cannot be selected for that semantic model.

Because permissions, the data source definition and the gateway status are all confirmed, a name mismatch is the most likely cause.`,incorrects_explanation:`• B: SQL Server is fully supported by the on-premises data gateway.
• C: SSO is an authentication option; it does not prevent the gateway from being mapped to the semantic model.
• D: Invalid credentials make the connection or refresh fail; they do not hide the gateway from the selection list.`,referencies:`Microsoft Learn – Add or remove a gateway data source (https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-data-sources)
Microsoft Learn – Troubleshoot gateways - Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-onprem-tshoot)`},417:{question:`You have a query in Power Query Editor that contains the following data.

image/PL-300/PL-300-options-417-1.png

You need to transform the data to appear as shown in the following table.

image/PL-300/PL-300-options-417-2.png

What should you do?`,options:{type:`single`,answers:{A:`Convert the Classes column into a list.`,B:`Unpivot the Classes column.`,C:`Extract the text between delimiters in the Classes column.`,D:`Split the Classes column into rows by using a delimiter.`}},answer:`D`,alert:``,explanation:`Each Classes cell holds a comma-separated list (for example "Biology, Chemistry, English, Calculus"). Split Column > By Delimiter with the comma delimiter and the advanced option Split into Rows creates one row per class and repeats StudentID and Student on each row, which gives exactly the target table.

Trim the result (or use comma + space as the delimiter) to remove the leading spaces.`,incorrects_explanation:`• A: Converting the column into a list produces a single list value, not a table with one row per class.
• B: Unpivot turns several columns into rows; it does not split values inside a single column.
• C: Extracting text between delimiters returns only one value per row, not all the classes.`,referencies:`Microsoft Learn – Split columns by delimiter (https://learn.microsoft.com/en-us/power-query/split-columns-delimiter)`},418:{question:`You have a Power BI report that will be rendered on a vertical display. You need to maximize the portion of the screen area used by the report.

What should you do?`,options:{type:`single`,answers:{A:`From Power BI Desktop, select Personalize visuals.`,B:`From the Power BI service, enable the Pages pane.`,C:`From the Canvas background setting of Power BI Desktop, configure the Image fit setting.`,D:`From the Canvas settings of Power BI Desktop, set a custom width and height.`}},answer:`D`,alert:``,explanation:`The default 16:9 landscape page leaves large empty areas on a portrait screen. In Format page > Canvas settings, set Type to Custom and enter a height greater than the width (for example 1080 × 1920) so the page matches the aspect ratio of the vertical display.`,incorrects_explanation:`• A: Personalize visuals lets consumers change visuals for themselves; it does not change the page size.
• B: The Pages pane is for navigation and actually takes screen space away from the report.
• C: Image fit controls how a background image fills the canvas, not the canvas dimensions.`,referencies:`Microsoft Learn – Format report pages in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-format-report-page)`},419:{question:`You use Power Query to import two tables named Order Header and Order Details from an Azure SQL database. The Order Header table relates to the Order Details table by using a column named Order ID in each table.

You need to combine the tables into a single query that contains the unique columns of each table.

What should you select in Power Query Editor?`,options:{type:`single`,answers:{A:`Merge queries`,B:`Append queries`,C:`Combine files`}},answer:`A`,alert:``,explanation:`Merge queries performs a join between two tables on matching column values (here Order ID). After expanding the joined table, the result contains the columns of both tables in a single query.`,incorrects_explanation:`• B: Append stacks the rows of tables with similar structure (like UNION); it does not join columns.
• C: Combine files consolidates multiple files with the same schema (for example from a folder); it does not apply to database tables.`,referencies:`Microsoft Learn – Merge queries overview (https://learn.microsoft.com/en-us/power-query/merge-queries-overview)
Microsoft Learn – Append queries (https://learn.microsoft.com/en-us/power-query/append-queries)
Microsoft Learn – Combine files overview (https://learn.microsoft.com/en-us/power-query/combine-files-overview)`},420:{question:`You have a data model that contains many complex DAX expressions. The expressions contain frequent references to the RELATED and RELATEDTABLE functions.

You need to recommend a solution to minimize the use of the RELATED and RELATEDTABLE functions. What should you recommend?`,options:{type:`single`,answers:{A:`Merge tables by using Power Query.`,B:`Hide unused columns in the model.`,C:`Split the model into multiple models.`,D:`Transpose.`}},answer:`A`,alert:``,explanation:`RELATED and RELATEDTABLE are needed to read values across relationships. Frequent use indicates a highly normalized (snowflake-like) model. Merging related tables in Power Query denormalizes the model, so the needed columns are in the same table and the DAX no longer has to traverse relationships.`,incorrects_explanation:`• B: Hiding columns only changes what report authors see; relationships still have to be traversed.
• C: Splitting the model adds complexity and does not remove the need for these functions.
• D: Transposing swaps rows and columns and has nothing to do with relationships.`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
Microsoft Learn – Merge queries overview (https://learn.microsoft.com/en-us/power-query/merge-queries-overview)
Microsoft Learn – RELATED function (DAX) (https://learn.microsoft.com/en-us/dax/related-function-dax)`},421:{question:`You build a report to analyze customer transactions from a database that contains the tables shown in the following table.

image/PL-300/PL-300-options-421.png

You import the tables. Which relationship should you use to link the tables?`,options:{type:`single`,answers:{A:`one-to-many from Customer to Transaction`,B:`one-to-one between Customer and Transaction`,C:`one-to-many from Transaction to Customer`,D:`many-to-many between Customer and Transaction`}},answer:`A`,alert:``,explanation:`CustomerID is the primary key of Customer (unique) and a foreign key in Transaction (repeats once per transaction). A customer can have many transactions, and each transaction belongs to one customer, so the relationship is one-to-many from Customer (dimension) to Transaction (fact).`,incorrects_explanation:`• B: One-to-one would mean each customer has only one transaction.
• C: This reverses the direction: Transaction is the many side, not the one side.
• D: Many-to-many is only needed when the key is not unique in either table; CustomerID is unique in Customer.`,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},422:{question:`You are creating a Microsoft Power BI model that has two tables named CityData and Sales.

CityData contains only the data shown in the following table.

image/PL-300/PL-300-options-422-1.png

Sales contains only the data shown in the following table.

image/PL-300/PL-300-options-422-2.png

For each of the following statements, select Yes if the statement is true. Otherwise, select No. NOTE: Each correct selection is worth one point.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-422-3.png`,answers:{1:`In the Sales table, you can write a DAX expression that uses the RELATED() function to get data from the CityData table.`,2:`A DAX expression of Sales total = CALCULATE(SUM(Sales[Sales]), ALL(Sales)) will produce the correct total sales value for each state, based on the data model.`,3:`A table visualization that uses CityData[State] and Sales[Sales] will contain sales from the state of TX.`}},answer:{1:!1,2:!1,3:!1},alert:``,explanation:`State is not unique in either table (CA and WA repeat in both), so the only possible relationship is many-to-many. RELATED() requires a regular relationship where the other table is on the one side, so it cannot be used. No.

ALL(Sales) removes every filter from Sales, so the measure always returns the grand total (790) for every state instead of each state's total. No.

CityData has no TX row. A many-to-many relationship is a limited relationship, and limited relationships do not add a blank row for unmatched values, so the TX sales (400) do not appear when grouping by CityData[State]. No.`,incorrects_explanation:``,referencies:`Microsoft Learn – RELATED function (DAX) (https://learn.microsoft.com/en-us/dax/related-function-dax)
Microsoft Learn – ALL function (DAX) (https://learn.microsoft.com/en-us/dax/all-function-dax)
Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},423:{question:`You build a report about warehouse inventory data. The dataset has more than 10 million product records from 200 warehouses worldwide.

You have a table named Products that contains the columns shown in the following table.

image/PL-300/PL-300-options-423-1.png

Warehouse managers report that it is difficult to use the report because the report uses only the product name in tables and visuals. The product name is contained within the ProductDescription column and is always the fourth value.

You need to modify the report to support the warehouse managers' requirement to explore inventory levels at different levels of the product hierarchy. The solution must minimize the model size.

Which three actions should you perform in sequence? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-423-2.png`,answers:{1:`Create a product hierarchy of Manufacturer, ProductSpecifications, ProductName, ProductSubcategory, and ProductCategory.`,2:`Replace the use of ProductDescription in the report with the product hierarchy.`,3:`Transform the ProductDescription column to contain only the text between the first and fourth > symbol.`,4:`Add the product hierarchy as an extra field in visuals where ProductDescription is used.`,5:`Add a column named ProductName that contains only the text between the third and fourth > symbol in the ProductDescription column.`,6:`Add a column named ProductName that contains all the text after the third > symbol in the ProductDescription column.`,7:`Create a product hierarchy of ProductCategory, ProductSubcategory, Manufacturer, ProductName, and ProductSpecifications.`}},answer:[`5`,`7`,`2`],alert:``,explanation:`ProductDescription has the pattern Category > Manufacturer > Subcategory > Name > Specifications, so the product name (for example "Super Carbon Bike") is the text between the third and fourth > symbol. Extracting it into a ProductName column gives the missing hierarchy level; taking all the text after the third > would also include the specifications.

Next, create a hierarchy ordered from the broadest to the most detailed level: ProductCategory, ProductSubcategory, Manufacturer, ProductName, ProductSpecifications. The other hierarchy option is in a meaningless order.

Finally, replace ProductDescription in the visuals with the hierarchy, so managers can drill down. Replacing it (instead of adding the hierarchy as an extra field) lets the long, high-cardinality ProductDescription column be removed from the model, which keeps the model small.`,incorrects_explanation:``,referencies:`Microsoft Learn – Text.BetweenDelimiters (https://learn.microsoft.com/en-us/powerquery-m/text-betweendelimiters)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},424:{question:`You are creating a Microsoft Power BI imported data model to perform basket analysis. The goal of the analysis is to identify which products are usually bought together in the same transaction across and within sales territories.

You import a fact table named Sales as shown in the exhibit.

image/PL-300/PL-300-options-424-1.png

The related dimension tables are imported into the model.

For each of the following statements, select Yes if the statement is true. Otherwise, select No. NOTE: Each correct selection is worth one point.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-424-2.png`,answers:{1:`The SalesRowID and AuditID columns can be removed from the model without impeding the analysis goals.`,2:`Both the OrderDateKey and OrderDate columns are necessary to perform the basket analysis.`,3:`The TaxAmt column must retain the current number of decimal places to perform the basket analysis.`}},answer:{1:!0,2:!1,3:!1},alert:``,explanation:`Basket analysis needs the order (SalesOrderNumber), the product (ProductKey) and the territory (SalesTerritoryKey). SalesRowID is a unique source-system row ID and AuditID tracks the load process; neither is needed, and removing these high-cardinality columns reduces the model size. Yes.

OrderDateKey and OrderDate carry the same date information; dates are not required for basket analysis at all, and if they were, one column would be enough (OrderDateKey to relate to the date dimension). No.

TaxAmt is irrelevant to which products are bought together, so its precision can be reduced or the column removed. No.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},425:{question:`You import a large dataset to Power Query Editor. You need to identify whether a column contains only unique values.

Which two Data Preview options can you use? Each correct answer presents a complete solution. NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Show whitespace`,B:`Column distribution`,C:`Column profile`,D:`Column quality`,E:`Monospaced`}},answer:[`B`,`C`],alert:``,explanation:`Column distribution shows, under each column header, the number of distinct and unique values. If both equal the row count, all the values are unique.

Column profile shows a statistics pane for the selected column that includes Count, Distinct and Unique values, so you can compare them directly.

Remember that by default profiling uses only the top 1,000 rows; for a large dataset, switch to Column profiling based on entire data set to be sure.`,incorrects_explanation:`• A: Show whitespace only displays spaces and line feeds in the cells.
• D: Column quality shows the percentages of valid, error and empty values, not distinct or unique counts.
• E: Monospaced only changes the font of the preview.`,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},426:{question:`You have a large dataset that contains more than 1 million rows. The table has a datetime column named Date.

You need to reduce the size of the data model. What should you do?`,options:{type:`single`,answers:{A:`Round the hour of the Date column to startOfHour.`,B:`Change the data type of the Date column to Text.`,C:`Trim the Date column.`,D:`Split the Date column into two columns, one that contains only the time and another that contains only the date.`}},answer:`D`,alert:``,explanation:`A datetime column has very high cardinality because almost every date-and-time combination is unique, and VertiPaq compresses high-cardinality columns poorly.

Splitting it into a date column (at most 365 values per year) and a time column (at most 86,400 values at second precision) creates two low-cardinality columns that compress much better, which reduces the model size. The date column can also relate to a date table.`,incorrects_explanation:`• A: Rounding to the hour reduces precision and changes the data; it also keeps a combined date-hour column with higher cardinality than splitting.
• B: Text columns use hash encoding and are usually larger than date/time columns.
• C: Trim removes leading and trailing spaces from text; it does not apply to datetime values.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},427:{question:`You have a prospective customer list that contains 1,500 rows of data. The list contains the following fields:

• First name
• Last name
• Email address
• State/Region
• Phone number

You import the list into Power Query Editor. You need to ensure that the list contains records for each State/Region to which you want to target a marketing campaign.

Which two actions should you perform? Each correct answer presents part of the solution. NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Open the Advanced Editor.`,B:`Select Column quality.`,C:`Enable Column profiling based on entire dataset.`,D:`Select Column distribution.`,E:`Select Column profile.`}},answer:[`C`,`E`],alert:``,explanation:`By default, data profiling evaluates only the top 1,000 rows. The list has 1,500 rows, so you must switch to Column profiling based on entire data set (in the status bar) to see every State/Region.

Column profile then shows the value distribution of the selected State/Region column, listing each value and its count, so you can verify that every target state or region is present.`,incorrects_explanation:`• A: The Advanced Editor shows the M code of the query, not a profile of the data.
• B: Column quality shows only the percentages of valid, error and empty values.
• D: Column distribution shows only a small histogram with distinct and unique counts under the header; it does not list the values for verification.`,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},428:{question:`You have the following three versions of an Azure SQL database:

• Test
• Production
• Development

You have a dataset that uses the development database as a data source.

You need to configure the dataset so that you can easily change the data source between the development, test, and production database servers from powerbi.com.

What should you do?`,options:{type:`single`,answers:{A:`Create a JSON file that contains the database server names. Import the JSON file to the dataset.`,B:`Create a parameter and update the queries to use the parameter.`,C:`Create a query for each database server and hide the development tables.`,D:`Set the data source privacy level to Organizational and use the ReplaceValue Power Query M function.`}},answer:`B`,alert:``,explanation:`Create a Power Query parameter (for example ServerName) and use it in the Source step of each query, for example Sql.Database(ServerName, "DatabaseName").

After you publish, the parameter value can be changed in the semantic model settings (Parameters) in the Power BI service, or with deployment pipeline parameter rules, so the source can be switched between development, test and production without editing the PBIX.`,incorrects_explanation:`• A: Importing a JSON file adds another data source and does not provide a way to switch the connection from the service.
• C: A query per server loads three copies of the data and increases model size and refresh time.
• D: Privacy levels control data isolation between sources, and Table.ReplaceValue changes cell values, not the connection.`,referencies:`Microsoft Learn – Using parameters in Power Query (https://learn.microsoft.com/en-us/power-query/power-query-query-parameters)
Microsoft Learn – Create deployment rules (https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/create-rules)`},429:{question:`You use an R visual to produce a map of 500,000 customers. You include the values of CustomerID, Latitude, and Longitude in the fields sent to the visual. Each customer ID is unique.

In powerbi.com, when users load the visual, they only see some of the customers.

What is the cause of the issue?`,options:{type:`single`,answers:{A:`The visual was built by using a different version of R.`,B:`The data comes from a Microsoft SQL Server source.`,C:`The data is deduplicated.`,D:`Too many records were sent to the visual.`}},answer:`D`,alert:``,explanation:`R visuals are limited to 150,000 rows of input data. When more rows are selected, only the top 150,000 rows are used and a message is shown on the image. With 500,000 customers, most of them are cut off.`,incorrects_explanation:`• A: An R version mismatch would cause a script error, not a partial result.
• B: The row limit applies regardless of the data source.
• C: Power BI does remove duplicate rows sent to an R visual, but each CustomerID is unique, so deduplication removes nothing here.`,referencies:`Microsoft Learn – Create Power BI visuals by using R (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-r-visuals)`},430:{question:`You have a dashboard that contains tiles pinned from a single report as shown in the Original Dashboard exhibit.

image/PL-300/PL-300-options-430-1.png

You need to modify the dashboard to appear as shown in the Modified Dashboard exhibit.

image/PL-300/PL-300-options-430-2.png

What should you do?`,options:{type:`single`,answers:{A:`Edit the details of each tile.`,B:`Change the report theme.`,C:`Change the dashboard theme.`,D:`Create a custom CSS file.`}},answer:`C`,alert:``,explanation:`The modified dashboard has a dark background, dark tiles, light text and a different color palette for all tiles. Dashboard themes in the Power BI service (Edit > Dashboard theme) apply such a change to the whole dashboard at once, using a built-in theme such as Dark or a custom JSON theme.`,incorrects_explanation:`• A: Tile details only change the title, subtitle, custom link and similar metadata, not the colors.
• B: A report theme changes the report; it does not change the dashboard background, and the pinned tiles would have to be pinned again.
• D: Power BI does not support custom CSS for dashboards.`,referencies:`Microsoft Learn – Use dashboard themes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-themes)`},431:{question:`You create a dataset sourced from dozens of flat files in Azure Blob storage. The dataset uses incremental refresh.

From powerbi.com, you deploy the dataset and several related reports to Microsoft Power BI Premium capacity.

You discover that the dataset refresh fails after the refresh runs out of resources.

What is a possible cause of the issue?`,options:{type:`single`,answers:{A:`Query folding is not occurring.`,B:`You selected Only refresh complete periods.`,C:`The data type of the column used to partition the data changed.`,D:`A filter is missing on the report.`}},answer:`A`,alert:``,explanation:`Incremental refresh relies on the RangeStart/RangeEnd filter being folded to the source so that each partition reads only its own data.

Flat files in Azure Blob storage do not support query folding. Power BI must read all the files for every partition and then apply the filter locally, which can exhaust the memory and resources of the capacity and make the refresh fail.`,incorrects_explanation:`• B: Only refresh complete periods just excludes the current incomplete period; it does not increase resource use.
• C: A changed data type would produce a data type or conversion error, not a resource exhaustion error.
• D: Report filters affect queries from visuals, not the refresh of the dataset.`,referencies:`Microsoft Learn – Incremental refresh and real-time data for semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview)
Microsoft Learn – Troubleshoot incremental refresh and real-time data (https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-troubleshoot)`},432:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this scenario, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have several reports and dashboards in a workspace. You need to grant all organizational users read access to a dashboard and several reports.

Solution: You publish an app to the entire organization.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`A workspace app packages selected dashboards and reports for distribution. When you publish or update the app, you can grant access to the entire organization. App users get read-only access to the included content, which meets the goal.`,incorrects_explanation:`• B: Publishing an app to the entire organization is the built-in way to give everyone read access to a set of dashboards and reports.`,referencies:`Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps)
Microsoft Learn – Ways to share your work in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-how-to-collaborate-distribute-dashboards-reports)`},433:{question:`You have two tables named Customers and Invoice in a Power BI model.

The Customers table contains the following fields:

• CustomerID
• Customer City
• Customer State
• Customer Name
• Customer Address 1
• Customer Address 2
• Customer Postal Code

The Invoice table contains the following fields:

• Order ID
• Invoice ID
• Invoice Date
• Customer ID
• Total Amount
• Total Item Count

The Customers table is related to the Invoice table through the Customer ID columns. A customer can have many invoices within one month.

The Power BI model must provide the following information:

• The number of customers invoiced in each state last month
• The average invoice amount per customer in each postal code

You need to define the relationship from the Customers table to the Invoice table. The solution must optimize query performance.

What should you configure? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-433.png`,answers:{Cardinality:{1:`Many-to-many`,2:`Many-to-one`,3:`One-to-many`,4:`One-to-one`},"Cross-filter direction":{1:`Both`,2:`Single`}}},answer:{Cardinality:`3`,"Cross-filter direction":`2`},alert:``,explanation:`CustomerID is unique in Customers and repeats in Invoice, so from Customers to Invoice the cardinality is one-to-many.

Both requirements filter invoices by customer attributes (state, postal code), so filters only need to flow from Customers to Invoice. A Single cross-filter direction is sufficient, and Microsoft recommends Single whenever possible because bidirectional filtering can hurt performance. Counting invoiced customers can be done with DISTINCTCOUNT(Invoice[Customer ID]) without bidirectional filtering.`,incorrects_explanation:``,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Bi-directional relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering)`},434:{question:`You have multiple dashboards. You need to ensure that when users browse the available dashboards from powerbi.com, they can see which dashboards contain Personally Identifiable Information (PII).

The solution must minimize configuration effort and impact on the dashboard design. What should you use?`,options:{type:`single`,answers:{A:`comments`,B:`tiles`,C:`Microsoft Information Protection sensitivity labels`,D:`Active Directory groups`}},answer:`C`,alert:``,explanation:`Sensitivity labels (Microsoft Purview Information Protection, formerly MIP) classify Power BI content. The label is shown next to the item name in workspace list views and other views, so users can see which dashboards contain PII while browsing. Applying a label does not change the dashboard layout.`,incorrects_explanation:`• A: Comments are for discussion inside a dashboard and are not visible in the list of dashboards.
• B: Adding a warning tile changes the dashboard design and is not visible while browsing the list.
• D: Groups control who has access, not how content is classified or labeled.`,referencies:`Microsoft Learn – Sensitivity labels in Power BI (https://learn.microsoft.com/en-us/power-bi/enterprise/service-security-sensitivity-label-overview)
Microsoft Learn – How to apply sensitivity labels in Power BI (https://learn.microsoft.com/en-us/power-bi/enterprise/service-security-apply-data-sensitivity-labels)`},435:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this scenario, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have a clustered bar chart that contains a measure named Salary as the value and a field named Employee as the axis. Salary is present in the data as a numerical amount representing US dollars.

You need to create a reference line to show which employees are above the median salary.

Solution: You create a median line by using the Salary measure.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`The Analytics pane of a clustered bar chart supports a Median line. Added on the Salary measure, it is calculated over the salaries of all employees on the axis, so every bar that extends past the line belongs to an employee above the median salary.`,incorrects_explanation:`• B: A median line on the Salary measure is exactly the reference line required; no DAX or other workaround is needed.`,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane)`},436:{question:`You have the Power BI data model shown in the following exhibit.

image/PL-300/PL-300-options-436-1.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic. NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-436-2.png`,answers:{"When a table visual is added to a blank report page and populated by using the StoreID field from the Sales table, a [answer choice] is displayed.":{1:`distinct count of the StoreID values`,2:`list of all the StoreID values`,3:`list of the distinct StoreID values`,4:`sum of the StoreID values`},"Adding a page filter of Sales[StoreID] = 1 will filter the values displayed on the page from [answer choice].":{1:`all the tables related to the Sales table`,2:`only the Sales table`,3:`only the Store table`,4:`the Sales table and the Customer table`}}},answer:{"When a table visual is added to a blank report page and populated by using the StoreID field from the Sales table, a [answer choice] is displayed.":`4`,"Adding a page filter of Sales[StoreID] = 1 will filter the values displayed on the page from [answer choice].":`2`},alert:`The original indicated 'list of the distinct StoreID values' for the first box. StoreID is of type Whole number and, by default, Power BI applies the Sum summarization to it, so the table shows the sum of the values. The second box (only the Sales table) is correct.`,explanation:`The exhibit shows that StoreID has the Whole number data type. In Power BI, numeric columns get a default summarization of Sum unless the modeler changes the Summarize by property to Don't summarize. When such a field is dropped into a table visual on its own, the visual shows a single aggregated value (the sum of all StoreID values), not a list of IDs. This is why ID columns are usually set to Don't summarize.

All relationships to Sales are one-to-many with a single cross-filter direction (from the dimension tables on the one side to Sales on the many side). A filter applied to Sales[StoreID] therefore filters only the Sales table; it does not propagate back to Store, Product, Calendar or Customer.`,incorrects_explanation:``,referencies:`Microsoft Learn – Work with aggregates (sum, average, and so on) in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/service-aggregates)
Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},437:{question:`You are enhancing a Power BI model that has DAX calculations. You need to create a measure that returns the year-to-date total sales from the same date of the previous calendar year.

Which DAX functions should you use? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.

Sales PYTD =
VAR startyear =
    STARTOFYEAR ( PREVIOUSYEAR ( 'Date'[Date] ) )
VAR enddate =
    LASTDATE ( Sales[Date] ) - 365
RETURN
    [Box 1] ( Sales[Sales] ),
    [Box 2] ( 'Calendar'[Date], startyear, enddate )
)`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-437.png`,answers:{"Box 1":{1:`CALCULATE (`,2:`DATESBETWEEN (`,3:`SAMEPERIODLASTYEAR (`,4:`SUM (`},"Box 2":{1:`CALCULATE`,2:`DATESBETWEEN`,3:`SAMEPERIODLASTYEAR`,4:`SUM`}}},answer:{"Box 1":`1`,"Box 2":`2`},alert:``,explanation:`CALCULATE evaluates SUM(Sales[Sales]) in a modified filter context. DATESBETWEEN returns a table of dates between startyear (the first day of the previous year) and enddate (the last sales date minus 365 days), and that table is used as the filter argument of CALCULATE.

Sales PYTD =
VAR startyear =
    STARTOFYEAR ( PREVIOUSYEAR ( 'Date'[Date] ) )
VAR enddate =
    LASTDATE ( Sales[Date] ) - 365
RETURN
    CALCULATE (
        SUM ( Sales[Sales] ),
        DATESBETWEEN ( 'Calendar'[Date], startyear, enddate )
    )

SAMEPERIODLASTYEAR only takes a dates column (it cannot take start and end dates), and SUM cannot modify filter context.`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – DATESBETWEEN function (DAX) (https://learn.microsoft.com/en-us/dax/datesbetween-function-dax)`},438:{question:`You need to design the data model to meet the report requirements. What should you do in Power BI Desktop?`,options:{type:`single`,answers:{A:`From Power Query, add columns to the Orders table to calculate the calendar quarter and the calendar month of the OrderDate column.`,B:`From Power BI Desktop, use the Auto date/time option when creating the reports.`,C:`From Power Query, add a date table. Create an active relationship to the OrderDate column in the Orders table and an inactive relationship to the ShippedDate column in the Orders table.`,D:`From Power Query, use a DAX expression to add columns to the Orders table to calculate the calendar quarter of the OrderDate column, the calendar month of the OrderDate column, the calendar quarter of the ShippedDate column, and the calendar month of the ShippedDate column.`}},answer:`C`,alert:``,explanation:`When a fact table has several date columns (OrderDate and ShippedDate), the recommended design is a dedicated date table related to the fact table. Only one relationship between two tables can be active, so OrderDate gets the active relationship and ShippedDate an inactive one. Measures that must analyze by shipped date activate the inactive relationship with USERELATIONSHIP inside CALCULATE.`,incorrects_explanation:`• A: Adds date attributes to the fact table and only covers OrderDate; it does not support analysis by ShippedDate and is not a reusable date dimension.
• B: Auto date/time creates a hidden date table per date column, bloats the model and does not provide a shared date dimension.
• D: Power Query uses M, not DAX, and adding redundant date columns to the fact table is poor modeling practice.`,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Date tables guidance for Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables)
Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/en-us/dax/userelationship-function-dax)`},439:{question:`You are building a Power BI report to analyze customer segments. You need to identify customer segments dynamically based on the Bounce Rate across dimensions such as source, geography, and demographics. The solution must minimize analysis effort.

Which type of visualization should you use?`,options:{type:`single`,answers:{A:`decomposition tree`,B:`funnel chart`,C:`Q&A`,D:`key influencers`}},answer:`D`,alert:``,explanation:`The key influencers visual is an AI visual that automatically analyzes the factors driving a metric. Its Top segments tab finds the combinations of dimension values (segments) where the metric of interest, such as Bounce Rate, is highest or lowest, so users get segments without manual exploration.`,incorrects_explanation:`• A: The decomposition tree is mainly an ad hoc, step-by-step drill-down tool; it requires more manual exploration.
• B: A funnel chart shows sequential stages of a process, not drivers or segments of a metric.
• C: Q&A requires users to know which question to ask; it does not surface significant segments automatically.`,referencies:`Microsoft Learn – Create key influencers visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-influencers)
Microsoft Learn – Create and view decomposition tree visuals in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-decomposition-tree)`},440:{question:`You have sales data in a star schema that contains four tables named Sales, Customer, Date, and Product. The Sales table contains purchase and ship dates.

Most often, you will use the purchase date to analyze the data, but you will analyze the data by both dates independently and together.

You need to design an imported dataset to support the analysis. The solution must minimize the model size and the number of queries against the data source.

Which data modeling design should you use?`,options:{type:`single`,answers:{A:`Use the Auto Date/Time functionality in Microsoft Power BI and do NOT import the Date table.`,B:`Duplicate the Date query in Power Query and create active relationships between Sales and both Date tables in the modeling view.`,C:`On the Date table, use a reference query in Power Query and create active relationships between Sales and both Date tables in the modeling view.`,D:`Import the Date table twice in Power Query and create active relationships between Sales and both Date tables in the modeling view.`}},answer:`C`,alert:``,explanation:`Analyzing by purchase date and ship date independently and together requires a role-playing date dimension: two date tables, each with an active relationship to its column in Sales. An inactive relationship would not allow both dates to be used at the same time in the same visual without measure-specific DAX.

Creating the second date table as a reference of the existing Date query reuses the query definition instead of creating an independent copy of the source logic, which is the approach the exam expects for minimizing source queries. Date tables are small, so having two of them has a negligible effect on model size.`,incorrects_explanation:`• A: Auto date/time creates a hidden date table per date column, increases model size and does not use the existing Date dimension.
• B: Duplicating the query creates an independent copy of the query that is evaluated separately against the source.
• D: Importing the table twice also creates two independent queries against the data source.`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},441:{question:`You are profiling data by using Power Query Editor. The AddressLine2 column in a table named Address is shown in the following exhibit.

image/PL-300/PL-300-options-441.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic. NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"There are [answer choice] different values in the column including nulls.":{1:`2`,2:`11`,3:`12`,4:`23`},"There are [answer choice] non-null values that occur only once in the column.":{1:`2`,2:`11`,3:`12`,4:`23`}}},answer:{"There are [answer choice] different values in the column including nulls.":`3`,"There are [answer choice] non-null values that occur only once in the column.":`2`},alert:``,explanation:`The column profile shows "12 distinct, 11 unique". Distinct is the number of different values in the column, and null (empty) counts as one of those values; the column is 98% empty, so null is one of the 12 distinct values.

Unique is the number of values that appear exactly once. Null appears many times, so it is not unique; the 11 unique values are non-null values that occur only once.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},442:{question:`Note: This question is part of a series of questions that present the same scenario. For your convenience, the scenario is repeated in each question. Each question presents a different goal and answer choices, but the text of the scenario is exactly the same in each question in this series.

Start of repeated scenario. You have a Microsoft SQL Server database that has the tables shown in the Database Diagram exhibit.

image/PL-300/PL-300-options-442-1.png

You plan to develop a Power BI model as shown in the Power BI Model exhibit.

image/PL-300/PL-300-options-442-2.png

You plan to use Power BI to import data from 2013 to 2015. Product Subcategory[Subcategory] contains NULL values. End of repeated scenario.

You implement the Power BI model. You need to edit the Product Category table query to match the desired Power BI model. How should you complete the advanced query? To answer, drag the appropriate values to the correct targets. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content. NOTE: Each correct selection is worth one point.

let
    Source= Sql.Databases ("localhost"),
    DB1= Source {[Name= "DB1"]} [Data],
    dbo_DimProductCategory= DB1{[Schema= "dbo", Item= "DimProductCategory"]} [Data],
    #"Var1" = [Target 1] (dbo_DimProductCategory, {"ProductCategoryAlternateKey", "SpanishProductCategoryName", "FrenchProductCategoryName"}),
    #"Var2" = [Target 2] (#"Var1", {{ "EnglishProductCategoryName", "Category"}, {"DimProductSubcategory", "Subcategory"}})
in
    #"Var2"`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-442-3.png`,answers:{1:`Table.Combine`,2:`Table.RemoveColumns`,3:`Table.RemoveRows`,4:`Table.RenameColumns`,5:`Table.ReorderColumns`,6:`Table.SelectColumns`}},answer:{"Target 1":`2`,"Target 2":`4`},alert:``,explanation:`The first step receives the table and a list of column names (the alternate key and the Spanish and French names) to discard, which is the signature of Table.RemoveColumns. The second step receives a list of {old name, new name} pairs, which is the signature of Table.RenameColumns; it renames EnglishProductCategoryName to Category and the related-table column to Subcategory.

let
    Source = Sql.Databases("localhost"),
    DB1 = Source{[Name = "DB1"]}[Data],
    dbo_DimProductCategory = DB1{[Schema = "dbo", Item = "DimProductCategory"]}[Data],
    #"Var1" = Table.RemoveColumns(
        dbo_DimProductCategory,
        {"ProductCategoryAlternateKey", "SpanishProductCategoryName",
"FrenchProductCategoryName"}
    ),
    #"Var2" = Table.RenameColumns(
        #"Var1",
        {{"EnglishProductCategoryName", "Category"}, {"DimProductSubcategory",
"Subcategory"}}
    )
in
    #"Var2"

Table.SelectColumns would need the list of columns to keep, and Table.ReorderColumns / Table.Combine / Table.RemoveRows do not match these arguments.`,incorrects_explanation:``,referencies:`Microsoft Learn – Table.RemoveColumns (https://learn.microsoft.com/en-us/powerquery-m/table-removecolumns)
Microsoft Learn – Table.RenameColumns (https://learn.microsoft.com/en-us/powerquery-m/table-renamecolumns)`},443:{question:`You have an app workspace that contains a dashboard and four reports. All the reports are generated from a single dataset that contains sales data for your company. The reports display the data configured as shown in the following table.

image/PL-300/PL-300-options-443.png

You need to ensure that the users of the reports can locate the correct report by using natural language queries. What should you do?`,options:{type:`single`,answers:{A:`From the properties of the dataset, create four Featured Q&A Questions.`,B:`From the Format settings of the reports, modify the Page Information.`,C:`From the properties of the dataset, modify the Q&A and Cortana settings.`,D:`From the properties of the workspace, modify the Language Settings.`}},answer:`B`,alert:`The original gave C (Q&A and Cortana settings of the dataset). The context of each report (Contoso, lawsuit, new management…) is not in the data, so the page information of each report must be configured (Q&A/Cortana and alternate names); therefore the most defensible answer is B. Old question based on Cortana (already retired).`,explanation:`The table describes each report by business context (owned by Contoso, product line changes, new management, lawsuit) that does not exist as data in the dataset. To let natural language queries find the right report, each report page must be exposed as an answer page and given alternate names that users would type (for example "Contoso" or "lawsuit").

This is configured in the report's Format pane, under Page information: enable Q&A/Cortana for the page and add alternate names. Dataset-level settings only enable natural language for the dataset; they cannot associate this report-specific context with each report.`,incorrects_explanation:`• A: Featured questions are only suggestions shown to users; they do not map free-form queries to a specific report.
• C: The dataset Q&A/Cortana setting only enables natural language querying on the dataset; it does not describe which report covers which context.
• D: Language settings affect the interface/Q&A language, not how reports are found.`,referencies:`Microsoft Learn – Best practices to optimize Q&A in Power BI (https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-best-practices)`},444:{question:`You open powerbi.com as shown in the following exhibit.

image/PL-300/PL-300-options-444-1.png

Use the drop-down menus to select the answer choice that completes each statement based on the information presented in the graphic. NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-444-2.png`,answers:{"A tenant administrator created a data classification that has a shorthand of [answer choice].":{1:`Customers`,2:`Insurance`,3:`Insurance Data`,4:`Sale`},"The dashboard uses a dataset named [answer choice].":{1:`Customers`,2:`Insurance`,3:`Insurance Data`,4:`Sale`}}},answer:{"A tenant administrator created a data classification that has a shorthand of [answer choice].":`4`,"The dashboard uses a dataset named [answer choice].":`2`},alert:``,explanation:`The tag shown next to the dashboard name (Customers) in the header is the shorthand of the data classification applied to the dashboard: Sale. Data classification tags are defined by tenant administrators.

Q&A lists the terms of the underlying dataset under the dataset name. The heading INSURANCE shows that the Customers dashboard uses the dataset named Insurance. Insurance Data is the workspace and Customers is the dashboard.`,incorrects_explanation:``,referencies:`Microsoft Learn – Q&A for Power BI business users (https://learn.microsoft.com/en-us/power-bi/consumer/end-user-q-and-a)`},445:{question:`You have a Power BI model that has the following tables:

• Product (ProductID, ProductName)
• Sales (OrderID, OrderDate, ProductID, SalespersonID, SalesAmount)
• Salesperson (SalespersonID, SalespersonName, Address)

You plan to create the following measure.

Measure1 = DISTINCTCOUNT ( Sales[ProductID] )

You need to create the following relationships:

• Sales to Product
• Sales to Salesperson

The solution must ensure that you can use Measure1 to display the count of products sold by each salesperson. How should you configure the relationships? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-445.png`,answers:{Cardinality:{1:`Many to One (*:1)`,2:`One to Many (1:*)`,3:`One to One (1:1)`},"Cross filter direction":{1:`Both`,2:`Single`}}},answer:{Cardinality:`1`,"Cross filter direction":`2`},alert:``,explanation:`Sales is the fact table with many rows per product and per salesperson, and Product and Salesperson are dimension tables with unique keys, so both relationships from Sales are many-to-one (*:1).

Measure1 counts distinct ProductID values in the Sales table. Placing Salesperson[SalespersonName] in a visual filters Sales through the Salesperson-to-Sales relationship, which a Single cross-filter direction (from the one side to the many side) already supports. Bidirectional filtering is not needed.`,incorrects_explanation:``,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},446:{question:`You have a Power BI report. You have a table named Data that contains 10 million rows. Data is used in the following visuals:

• A card that shows the number of records
• A bar chart that shows total transaction amount by territory
• A scatter plot that shows transaction amount and profit amount on the axes and points colored by territory

You need to modify the scatter plot to make it easier for users to identify meaningful patterns. The solution must not affect the accuracy of the other visuals. What should you do?`,options:{type:`single`,answers:{A:`Apply a row filter to the Data query in Power Query Editor.`,B:`Add a trend line to the scatter plot.`,C:`Enable high-density sampling on the scatter plot.`,D:`Add a count field of the transaction amount to the size bucket of the scatter plot.`}},answer:`C`,alert:`The original gave B (trend line). With 10 million rows the problem is the sampling of the scatter chart, and the intended option is to turn on high-density sampling (C), which better represents the shape of the data and the outliers without affecting the other visuals.`,explanation:`With 10 million rows, a scatter chart cannot plot every point and must sample the data. Basic sampling can miss important points and outliers. The high-density sampling algorithm selects points that better represent the shape of the data and preserve outliers, so users can identify meaningful patterns more easily.

It is a setting of the scatter visual only, so it does not change the data in the model and does not affect the card or the bar chart.`,incorrects_explanation:`• A: Filtering rows in Power Query removes data from the model and changes the results of the card and the bar chart.
• B: A trend line summarizes one overall linear relationship, but the plotted points are still a basic sample of the 10 million rows, so patterns and outliers can still be hidden.
• D: Adding a size field turns the chart into a bubble chart and adds visual noise; it does not address sampling of the large dataset.`,referencies:`Microsoft Learn – High-density sampling in Power BI scatter charts (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-high-density-scatter-charts)`},447:{question:`You are modifying a Power BI model by using Power BI Desktop. You have a table named Sales that contains the following fields.

image/PL-300/PL-300-options-447-1.png

You have a table named Transaction Size that contains the following data.

image/PL-300/PL-300-options-447-2.png

You need to create a calculated column to classify each transaction as small, medium, or large based on the value in Sales Amount. How should you complete the code? To answer, drag the appropriate values to the correct targets. Each value may be used once, more than once, or not at all. You may need to drag the split bar between panes or scroll to view content. NOTE: Each correct selection is worth one point.

Transaction Size =
VAR SalesTotal = 'Sales'[Sales]
VAR FilterSegment =
    [Target 1] (
        'Transaction Size',
        [Target 2] (
            'Transaction Size'[Min] <= SalesTotal,
            'Transaction Size'[Max] >= SalesTotal
        )
    )
VAR Result =
    [Target 3] ( DISTINCT ( 'Transaction Size'[Transaction Size] ), FilterSegment )
RETURN
    Result`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-447-3.png`,answers:{1:`ALL`,2:`AND`,3:`CALCULATE`,4:`FILTER`,5:`OR`,6:`SUM`}},answer:{"Target 1":`4`,"Target 2":`2`,"Target 3":`3`},alert:``,explanation:`FILTER iterates the Transaction Size table and keeps the row whose range contains the current sales amount. AND combines the two conditions (Min <= SalesTotal and Max >= SalesTotal); both must be true. CALCULATE then evaluates DISTINCT('Transaction Size'[Transaction Size]) using the filtered table as a filter argument, returning the single matching size name.

Transaction Size =
VAR SalesTotal = 'Sales'[Sales Amount]
VAR FilterSegment =
    FILTER (
        'Transaction Size',
        AND (
            'Transaction Size'[Min] <= SalesTotal,
            'Transaction Size'[Max] >= SalesTotal
        )
    )
VAR Result =
    CALCULATE (
        DISTINCT ( 'Transaction Size'[Transaction Size] ),
        FilterSegment
    )
RETURN
    Result

OR would match rows where only one condition is true, so several sizes could be returned.`,incorrects_explanation:``,referencies:`Microsoft Learn – FILTER function (DAX) (https://learn.microsoft.com/en-us/dax/filter-function-dax)
Microsoft Learn – AND function (DAX) (https://learn.microsoft.com/en-us/dax/and-function-dax)
Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)`},448:{question:`You have a Power BI report that contains a measure named Total Sales. You need to create a new measure that will return the sum of Total Sales for a year up to a selected date.

How should you complete the DAX expression? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.

Measure =
[Box 1] (
    [Total Sales],
    [Box 2]
)`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`TOTALYTD`,2:`CALCULATE`,3:`SUM`,4:`EVALUATE`},"Box 2":{1:`'Date'[Date]`,2:`TODAY()`,3:`EOMONTH('Date'[Date])`,4:`LASTDATE('Date'[Date])`}},answer_image:`image/PL-300/PL-300-options-448.png`},answer:{"Box 1":`1`,"Box 2":`1`},alert:``,explanation:`TOTALYTD evaluates an expression for the year to date, up to the last date in the current filter context (the selected date). Its second argument must be a column of dates, so 'Date'[Date] is used.

Measure =
TOTALYTD (
    [Total Sales],
    'Date'[Date]
)

TODAY() and EOMONTH() return scalar values, not a dates column, and LASTDATE returns a single-row table, so they are not valid dates arguments here. CALCULATE would need an extra filter such as DATESYTD, and SUM cannot take a measure.`,incorrects_explanation:``,referencies:`Microsoft Learn – TOTALYTD function (DAX) (https://learn.microsoft.com/en-us/dax/totalytd-function-dax)`},449:{question:`You have a Power BI workspace that contains a dataset, a report, and a dashboard. The following groups have access:

• External users can access the dashboard.
• Managers can access the dashboard and a manager-specific report.
• Employees can access the dashboard and a row-level security (RLS) constrained report.

You need all users, including the external users, to be able to tag workspace administrators if they identify an issue with the dashboard. The solution must ensure that other users see the issues that were raised. What should you use?`,options:{type:`single`,answers:{A:`subscriptions`,B:`comments`,C:`alerts`,D:`chat in Microsoft Teams`}},answer:`B`,alert:``,explanation:`Comments can be added to dashboards (and individual tiles) by anyone who can view them, including guest users. Comments support @mentions to notify people such as workspace administrators, and the conversation is visible to everyone with access to the dashboard.`,incorrects_explanation:`• A: Subscriptions email snapshots of content; they are not a feedback channel.
• C: Data alerts notify a user when a tile value crosses a threshold; they are personal and cannot tag others.
• D: Teams chat is outside the dashboard, external users may not be in the conversation, and other dashboard users would not necessarily see the issues.`,referencies:`Microsoft Learn – Add comments to a report or dashboard (https://learn.microsoft.com/en-us/power-bi/consumer/end-user-comment)`},450:{question:`You have a Power BI report. You have the following tables.

image/PL-300/PL-300-options-450-1.png

You have the following DAX measure.

image/PL-300/PL-300-options-450-2.png

For each of the following statements, select Yes if the statement is true. Otherwise, select No. NOTE: Each correct selection is worth one point.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-450-3.png`,answers:{1:`A table visual that displays the date hierarchy at the year level and the [Accounts] measure will show the total number of accounts that were live throughout the year.`,2:`A table visual that displays the date hierarchy at the month level and the [Accounts] measure will show the total number of accounts that were live throughout the month.`,3:`A table visual that displays the date hierarchy at the day level and the [Accounts] measure will show the total number of accounts that were live that day.`}},answer:{1:!1,2:!1,3:!0},alert:`The image of the measure is cropped (only 'Accounts := CALCULATE (' is visible), so the exact formula cannot be verified; the answer No/No/Yes is valid both if it filters by the last day of the period and if it counts all the accounts of the period.`,explanation:`Balances has one row per account per day while the account is live. The Accounts measure (a CALCULATE over a distinct count of accounts, typically restricted to the last date of the period, e.g. LASTDATE('Date'[Date])) returns at day level exactly the accounts that had a balance that day, so the day statement is true.

At month or year level the measure does not check that the account had a balance on every day of the period: it returns either the accounts live on the last day of the period or the accounts live at any point in the period. In neither case is it the number of accounts live throughout the whole month or year, so those statements are false.`,incorrects_explanation:``,referencies:`Microsoft Learn – DISTINCTCOUNT function (DAX) (https://learn.microsoft.com/en-us/dax/distinctcount-function-dax)
Microsoft Learn – LASTDATE function (DAX) (https://learn.microsoft.com/en-us/dax/lastdate-function-dax)`},451:{question:`You have a table named Employee that contains the following data.

image/PL-300/PL-300-options-451-1.png

Each employee has one manager as shown in the ParentEmployeeID column. All reporting paths lead to the CEO at the top of the organizational hierarchy.

You need to create a calculated column that returns the count of levels from each employee to the CEO. Which DAX expression should you use?`,options:{type:`single`,image:`image/PL-300/PL-300-options-451-2.png`,answers:{A:`PATHITEM(PATH(Employee[EmployeeID], Employee[ParentEmployeeID]), 1, INTEGER)`,B:`PATHCONTAINS(PATH(Employee[EmployeeID], Employee[ParentEmployeeID]), 1)`,C:`PATH(Employee[EmployeeID], Employee[ParentEmployeeID])`,D:`PATHLENGTH(PATH(Employee[EmployeeID], Employee[ParentEmployeeID]))`}},answer:`D`,alert:`The original marked B (PATHCONTAINS), but its own explanation described PATHLENGTH. PATHCONTAINS returns a Boolean value; the expression that counts the levels up to the CEO is PATHLENGTH(PATH(...)), that is, option D.`,explanation:`PATH returns a delimited text string with the IDs of all ancestors of the current employee, from the top (CEO) down to the employee itself, for example 100|101|103|104. PATHLENGTH returns the number of items in that path, which is the number of levels from the employee up to the CEO.

Levels = PATHLENGTH ( PATH ( Employee[EmployeeID], Employee[ParentEmployeeID] ) )`,incorrects_explanation:`• A: PATHITEM returns the item at a given position (here the first one, the CEO's ID), not a count.
• B: PATHCONTAINS returns TRUE/FALSE depending on whether an item exists in the path; it does not count levels.
• C: PATH returns the path string itself, not the number of levels.`,referencies:`Microsoft Learn – PATHLENGTH function (DAX) (https://learn.microsoft.com/en-us/dax/pathlength-function-dax)
Microsoft Learn – PATH function (DAX) (https://learn.microsoft.com/en-us/dax/path-function-dax)
Microsoft Learn – Understanding functions for parent-child hierarchies in DAX (https://learn.microsoft.com/en-us/dax/understanding-functions-for-parent-child-hierarchies-in-dax)`},452:{question:`You have the Power BI data model shown in the following exhibit. [Exhibit image not available in the source.]

The Sales table has the following columns. [Image not available in the source.]

The data model must support the following analysis:

• Total sales by product by month in which the order was placed
• Quantities sold by product by day on which the order was placed
• Number of sales transactions by quarter in which the order was placed

For each of the following statements, select Yes if the statement is true. Otherwise, select No. NOTE: Each correct selection is worth one point. [Statements image not available in the source.]`,options:{type:`boolean`,answers:{1:`Removing the LastUpdated column.`,2:`Removing the ProductID column.`,3:`Removing the ShipDate column.`}},answer:{1:!0,2:!1,3:!0},alert:`The images of the exhibit, the columns and the statements could not be extracted from the PDF; the statements have been reconstructed from the original explanation and cannot be verified.`,explanation:`All the required analyses are by product and by order date (day, month, quarter). ProductID is the key that relates Sales to Product, so it is required for any "by product" analysis and cannot be removed.

LastUpdated is an audit column and ShipDate records a different event from the order date; neither is needed for the stated analyses, so removing them reduces model size without losing capability.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},453:{question:`You need to create a Power BI theme that will be used in multiple reports. The theme will include corporate branding for font size, color, and bar chart formatting. What should you do?`,options:{type:`single`,answers:{A:`From Power BI Desktop, customize the current theme.`,B:`From Power BI Desktop, use a built-in report theme.`,C:`Create a theme as a JSON file and import the theme into Power BI Desktop.`,D:`Create a theme as a PBIVIZ file and import the theme into Power BI Desktop.`}},answer:`C`,alert:``,explanation:`A report theme JSON file can define the color palette, text classes (font sizes and colors) and visualStyles for specific visuals such as bar charts. The same JSON file can be imported (Browse for themes) into every report, which makes it the right choice for reusable corporate branding.`,incorrects_explanation:`• A: Customizing the current theme applies only to the current report (it can be exported, but by itself it does not cover detailed per-visual formatting across reports).
• B: Built-in themes do not contain the corporate branding.
• D: PBIVIZ is the package format for custom visuals, not themes.`,referencies:`Microsoft Learn – Use report themes in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes)
Microsoft Learn – Report theme JSON file format (https://learn.microsoft.com/en-us/power-bi/create-reports/report-themes-create-custom)`},454:{question:`A manager can represent only a single country. You need to use row-level security (RLS) to meet the following requirements:

• The managers must only see the data of their respective country.
• The number of RLS roles must be minimized.

Which two actions should you perform? Each correct answer presents a complete solution. NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Create a single role that filters Country[ManagerEmail] by using the USERNAME DAX function.`,B:`Create a single role that filters Country[ManagerEmail] by using the USEROBJECTID DAX function.`,C:`For the relationship between Purchase Detail and Purchase, select Apply security filter in both directions.`,D:`Create one role for each country.`,E:`For the relationship between Purchase and Purchase Detail, change the Cross filter direction to Single.`}},answer:[`A`,`C`],alert:`The exhibit of the model (Country, Purchase and Purchase Detail tables) does not appear in the PDF, so the direction of the relationships cannot be verified; A and C, the usual answer, is kept.`,explanation:`A single dynamic role minimizes the number of roles: the rule compares the manager email column with the identity of the signed-in user. In the Power BI service, USERNAME() (like USERPRINCIPALNAME()) returns the user's UPN, which matches the email address.

The security filter on the Country table must reach the purchase data. In this model the filter has to cross the relationship between Purchase and Purchase Detail against its default direction, so the relationship must be bidirectional with Apply security filter in both directions enabled; otherwise RLS filters propagate only from the one side to the many side.`,incorrects_explanation:`• B: USEROBJECTID returns the Microsoft Entra object ID (a GUID), which does not match an email column.
• D: One role per country is static RLS and does not minimize the number of roles.
• E: Setting the relationship to Single prevents the security filter from reaching the required table.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Bi-directional relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering)`},455:{question:`You are creating a report in Power BI Desktop. You load a data extract that includes a free text field named col1.

You need to analyze the frequency distribution of the string lengths in col1. The solution must not affect the size of the model. What should you do?`,options:{type:`single`,answers:{A:`In the report, add a DAX calculated column that calculates the length of col1.`,B:`In the report, add a DAX function that calculates the average length of col1.`,C:`From Power Query Editor, add a column that calculates the length of col1.`,D:`From Power Query Editor, change the distribution for the Column profile to group by length for col1.`}},answer:`D`,alert:`The original gave A (DAX calculated column), but any new column affects the size of the model. The Power Query column profile allows grouping the distribution by text length without adding anything to the model, so the correct answer is D.`,explanation:`In Power Query Editor, the Column profile pane shows a value distribution chart for the selected column. For text columns, the chart can be grouped by Text length (Group by > Text length), which shows the frequency distribution of string lengths directly.

Data profiling is only a design-time tool in Power Query Editor: it adds no step and no column, so it does not change the model size.`,incorrects_explanation:`• A: A calculated column is stored in the model and increases its size.
• B: An average length is a single value, not a frequency distribution.
• C: A new Power Query column is loaded into the model and increases its size.`,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},456:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have a Power BI report that imports a date table and a sales table from an Azure SQL database data source. The sales table has the following date foreign keys:

• Due Date
• Order Date
• Delivery Date

You need to support the analysis of sales over time based on all the date foreign keys.

Solution: From Power Query Editor, you rename the date query as Due Date. You reference the Due Date query twice to make the queries for Order Date and Delivery Date.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`This creates three role-playing date tables (Due Date, Order Date and Delivery Date). Each one can have an active relationship to its corresponding foreign key in the sales table, so sales can be analyzed over time by any of the dates, independently or together. Referencing the original query is the recommended way to create role-playing dimension tables in Power Query.`,incorrects_explanation:`• B: The solution does support analysis by all three date keys.`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},457:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

From Power Query Editor, you profile the data shown in the following exhibit.

image/PL-300/PL-300-options-457.png

The IoT ID column is unique to each row in the query. You need to analyze IoT events by the hour and day of the year. The solution must improve dataset performance.

Solution: You create a custom column that concatenates the IoT GUID column and the IoT ID column and then delete the IoT GUID and IoT ID columns.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`The solution does nothing to the IoT DateTime column, so it does not enable analysis by hour and day of the year. It also creates a long, 100% unique text column, which compresses poorly and increases model size. The right approach is to remove the high-cardinality GUID/ID columns that are not needed and to split IoT DateTime into lower-cardinality date and hour (time) columns.`,incorrects_explanation:`• A: The concatenated column is even higher cardinality text and the time analysis is not addressed.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},458:{question:`You have the following query in Power Query Editor.

image/PL-300/PL-300-options-458.png

You need to shape the query to display the following three columns:

• Month
• Sales
• Year

What should you select in Power Query Editor?`,options:{type:`single`,answers:{A:`Pivot column`,B:`Merge columns`,C:`Unpivot columns`,D:`Transpose`}},answer:`C`,alert:``,explanation:`The query has one row per month and one column per year (2020, 2021). Selecting the year columns and choosing Unpivot columns (or selecting Month and choosing Unpivot other columns) turns them into attribute/value pairs: the Attribute column becomes Year and the Value column becomes Sales, alongside Month.`,incorrects_explanation:`• A: Pivot does the opposite: it turns row values into columns.
• B: Merge columns concatenates columns into one text column.
• D: Transpose swaps all rows and columns, giving months as columns instead of the required three columns.`,referencies:`Microsoft Learn – Unpivot columns (https://learn.microsoft.com/en-us/power-query/unpivot-column)`},459:{question:`You have a CSV file that contains user complaints. The file contains a column named Logged. Logged contains the date and time each complaint occurred. The data in Logged is in the following format: 2018-12-31 at 08:59.

You need to be able to analyze the complaints by the logged date and use a built-in date hierarchy. What should you do?`,options:{type:`single`,answers:{A:`Create a column by example that starts with 2018-12-31.`,B:`Apply a transformation to extract the last 11 characters of the Logged column and set the data type of the new column to Date.`,C:`Apply a transformation to extract the first 11 characters of the Logged column.`,D:`Split the Logged column by using "at" as the delimiter.`}},answer:`D`,alert:`Disputed question: some sources give option A (column from examples). D is kept because the split automatically adds the change type step and generates a column of type Date.`,explanation:`A built-in date hierarchy requires a column of type Date. Splitting Logged by the delimiter " at " produces a date part (2018-12-31) and a time part (08:59). Power Query automatically adds a Changed Type step after the split, so the first column is detected as Date and can be used with the date hierarchy.`,incorrects_explanation:`• A: Column from examples generates a text extraction; the new column is not guaranteed to be typed as Date without an additional step.
• B: The last 11 characters are "at 08:59" plus part of the date, not a valid date.
• C: The first 11 characters include a trailing space and the result stays as text, so no date hierarchy is available.`,referencies:`Microsoft Learn – Split columns by delimiter (https://learn.microsoft.com/en-us/power-query/split-columns-delimiter)
Microsoft Learn – Auto date/time guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/auto-date-time)`},460:{question:`You have the Power BI data model shown in the following exhibit.

image/PL-300/PL-300-options-460.png

You need to create a measure to count the number of product categories that had products sold during a selected period. How should you complete the DAX expression? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.

Product Categories Sold =
CALCULATE ( [Box 1] [Box 2] )`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`DISTINCTCOUNT('Product'[ProductCategory]),`,2:`COUNT('Product'[ProductCategory]),`,3:`DISTINCTCOUNT('Sales'[ProductID]),`,4:`SUM('Sales'[SalesQuantity]),`},"Box 2":{1:`'Sales'`,2:`'Product'`,3:`'Product'[ProductCategory]`,4:`'Date'`}}},answer:{"Box 1":`1`,"Box 2":`1`},alert:``,explanation:`DISTINCTCOUNT('Product'[ProductCategory]) counts unique categories. On its own it would count all categories in Product, because filters on Date reach Sales but do not flow from Sales back to Product (single direction).

Using the 'Sales' table as a filter argument of CALCULATE applies the expanded Sales table (only the sales rows visible in the selected period, including their related Product rows) as a filter, so only categories with sales in that period are counted.

Product Categories Sold =
CALCULATE (
    DISTINCTCOUNT ( 'Product'[ProductCategory] ),
    'Sales'
)`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – DISTINCTCOUNT function (DAX) (https://learn.microsoft.com/en-us/dax/distinctcount-function-dax)`},461:{question:`You have a Microsoft SharePoint Online site that contains several document libraries. One of the document libraries contains manufacturing reports saved as Microsoft Excel files. All the manufacturing reports have the same data structure.

You need to use Power BI Desktop to load only the manufacturing reports to a table for analysis. What should you do?`,options:{type:`single`,answers:{A:`Get data from a SharePoint folder, enter the site URL, and then select Combine & Load.`,B:`Get data from a SharePoint list and enter the site URL. Select Combine & Transform, then filter by the folder path to the manufacturing reports library.`,C:`Get data from a SharePoint list, enter the site URL, and then select Combine & Load.`,D:`Get data from a SharePoint folder and enter the site URL. Select Transform, then filter by the folder path to the manufacturing reports library.`}},answer:`D`,alert:``,explanation:`The SharePoint folder connector takes the site URL and lists all files in all document libraries of the site. Selecting Transform Data opens Power Query Editor, where you filter the Folder Path column to the manufacturing reports library and then combine the remaining Excel files into one table.`,incorrects_explanation:`• A: Combine & Load combines files from all libraries without filtering first.
• B: The SharePoint list connector reads list items, not files in a document library.
• C: Wrong connector and no filtering of the library.`,referencies:`Microsoft Learn – SharePoint folder connector (https://learn.microsoft.com/en-us/power-query/connectors/sharepoint-folder)
Microsoft Learn – Combine files overview (https://learn.microsoft.com/en-us/power-query/combine-files-overview)`},462:{question:`You are building a data model for a Power BI report. You have data formatted as shown in the following table.

image/PL-300/PL-300-options-462-1.png

You need to create a clustered bar chart as shown in the following exhibit.

image/PL-300/PL-300-options-462-2.png

What should you do?`,options:{type:`single`,answers:{A:`From Power Query Editor, split the Machine-User column by using a delimiter.`,B:`In a DAX function, create two calculated columns named Machine and User by using the SUBSTITUTE function.`,C:`From Power Query Editor, create a column that contains the last three digits of the Machine-User column.`,D:`In a DAX function, create two measures named Machine and User by using the SUBSTITUTE function.`}},answer:`A`,alert:``,explanation:`The chart uses Machine on the axis and User in the legend, so the combined Machine-User column (e.g. ABC-123) must become two columns. Split Column by Delimiter with "-" in Power Query Editor produces Machine (ABC) and User (123) in one step.`,incorrects_explanation:`• B: SUBSTITUTE replaces text; it does not extract the parts before or after the delimiter.
• C: Only creates the User column; the Machine column would still be missing.
• D: Measures cannot be used as axis or legend categories.`,referencies:`Microsoft Learn – Split columns by delimiter (https://learn.microsoft.com/en-us/power-query/split-columns-delimiter)`},463:{question:`You have a Microsoft Excel spreadsheet that contains the data shown in the following table.

image/PL-300/PL-300-options-463-1.png

You plan to build a data model for a Power BI report. You need to prepare the data so that it is available to the model in the format shown in the following table.

image/PL-300/PL-300-options-463-2.png

Which three actions should you perform in sequence in Power Query Editor? To answer, move the appropriate actions from the list of actions to the answer area and arrange them in the correct order.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-463-3.png`,answers:{1:`Group by [Department],[School1],[School2],[School3],[School4] and create a new column named [Avg Score] that uses the AVERAGE function on the [Stage] column.`,2:`Select and unpivot the [Department] and [Stage] columns.`,3:`Select the [Department] and [Stage] columns and unpivot the other columns.`,4:`Rename the [Attribute] column as [School] and the [Value] column as [Score].`,5:`Group by [Department] and [School] and create a new column named [Avg Score] that uses the AVERAGE function on the [Score] column.`}},answer:[`3`,`4`,`5`],alert:``,explanation:`Unpivot other columns (with Department and Stage selected) turns School1–School4 into Attribute/Value pairs. Renaming them to School and Score gives meaningful names. Grouping by Department and School with Average of Score produces Avg Score (e.g. Mathematics/School1 = (75 + 80) / 2 = 77.5).`,incorrects_explanation:``,referencies:`Microsoft Learn – Unpivot columns (https://learn.microsoft.com/en-us/power-query/unpivot-column)
Microsoft Learn – Group by or summarize rows (https://learn.microsoft.com/en-us/power-query/group-by)`},464:{question:`You have a Power BI model that contains a table named Sales. The Sales table contains the following columns:

• Order Line ID
• Product ID
• Unit Price
• Order ID
• Quantity

Orders are uniquely identified by using the order ID and can have multiple order lines. Each order line within an order contains a different product ID.

You need to write a DAX measure that counts the number of orders. Which formula should you use?`,options:{type:`single`,answers:{A:`COUNTROWS('Sales')`,B:`COUNT('Sales'[Order ID])`,C:`COUNTA('Sales'[Order ID])`,D:`DISTINCTCOUNT('Sales'[Order ID])`}},answer:`D`,alert:``,explanation:`Sales is at order-line grain, so the same Order ID appears once per line. DISTINCTCOUNT('Sales'[Order ID]) counts each order ID once, which is the number of orders.`,incorrects_explanation:`• A: COUNTROWS counts order lines, not orders.
• B: COUNT counts every non-blank Order ID value, i.e. order lines.
• C: COUNTA also counts every non-blank value, i.e. order lines.`,referencies:`Microsoft Learn – DISTINCTCOUNT function (DAX) (https://learn.microsoft.com/en-us/dax/distinctcount-function-dax)`},465:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have five reports and two dashboards in a workspace. You need to grant all organizational users read access to one dashboard and three reports.

Solution: In Microsoft Entra ID (formerly Azure AD), you create a group that contains all the users. You share each selected report and the one dashboard to the group.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:`The original said B (No), arguing that it is not the 'best practice' (an app would be needed). Sharing each report and the dashboard with an Entra ID group that contains all the users does give them read access only to these items, so it meets the goal. Debatable question; some sources give B.`,explanation:`Sharing a report or dashboard grants the recipients Read permission on that specific item. Power BI supports sharing with Microsoft Entra security groups (and mail-enabled groups), so sharing the three selected reports and the one dashboard with a group that contains every user gives all organizational users read access to exactly those items and nothing else in the workspace.

Publishing an app with an audience is usually the recommended way to distribute content broadly, but the requirement here is only to grant read access to a subset of items, and per-item sharing with a group achieves that. (Recipients still need a Pro/PPU license, or the workspace must be on a Premium/Fabric capacity, for free users to view the content.)`,incorrects_explanation:`• B: Sharing with a security group is a supported way to grant Read access to individual reports and dashboards; best-practice preferences (such as using an app) don't make the solution fail the stated goal.`,referencies:`Microsoft Learn – Share Power BI reports and dashboards with coworkers and others (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-share-dashboards)
Microsoft Learn – Ways to collaborate and share in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-how-to-collaborate-distribute-dashboards-reports)`},466:{question:`You have a Power BI dataset named Finance that is hosted in a Power BI workspace. The finance team at your company is NOT currently a member of any Power BI workspace roles.

You need to enable the finance team to use Microsoft Excel to analyze the Finance dataset.

What should you do?`,options:{type:`single`,answers:{A:`Create a row-level security (RLS) role and add the finance team to the role as members.`,B:`Provide an Excel workbook that is connected to the Finance dataset.`,C:`Grant the finance team write permissions to the Finance dataset.`,D:`Grant the finance team build permissions to the Finance dataset.`}},answer:`D`,alert:``,explanation:`Analyze in Excel (and any Excel connection to a Power BI semantic model) requires the user to have Build permission on the dataset, or a workspace role of Contributor or higher. Because the finance team has no workspace role, granting Build permission is the least-privileged way to let them connect from Excel and create PivotTables over the Finance dataset without being able to modify it.`,incorrects_explanation:`• A: RLS roles only filter data for users who already have access; they don't grant permission to connect to the dataset.
• B: A pre-connected workbook still fails if the users lack Build permission on the dataset.
• C: Write permission lets users modify the dataset; it is more than needed for analysis in Excel.`,referencies:`Microsoft Learn – Build permission for shared semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-build-permissions)
Microsoft Learn – Analyze in Excel (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-analyze-in-excel)`},467:{question:`You have the CSV file shown in the following table.

image/PL-300/PL-300-options-467.png

You use Power Query Editor to preview the data in the file. You need to transform the data to meet the following requirements:

• The first column must contain the month.
• The second column must contain the year.
• The third column must contain the order amount for the month and year.

Which transformation should you use first?`,options:{type:`single`,answers:{A:`unpivot`,B:`pivot`,C:`transpose`,D:`remove`}},answer:`A`,alert:``,explanation:`The file is in a crosstab (wide) layout: one row per month and one column per year (2021, 2022). Selecting the Month column and using Unpivot Other Columns (or unpivoting the year columns) produces three columns: Month, Attribute (the year) and Value (the order amount). You can then rename Attribute to Year and Value to Amount.`,incorrects_explanation:`• B: Pivot turns row values into columns, making the table wider — the opposite of what is required.
• C: Transpose swaps rows and columns, giving months as columns; it does not produce Month/Year/Amount columns.
• D: Removing the year columns would delete the order amounts.`,referencies:`Microsoft Learn – Unpivot columns (https://learn.microsoft.com/en-us/power-query/unpivot-column)`},468:{question:`A user creates a Power BI report named ReportA that uses a custom theme. You create a dashboard named DashboardA.

You need to ensure that DashboardA uses the custom theme. The solution must minimize development effort.

Which two actions should you perform? Each correct answer presents part of the solution. NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`From DashboardA, upload a JSON theme.`,B:`Publish ReportA to the Microsoft Power BI Community theme gallery.`,C:`From DashboardA, create a custom theme.`,D:`From ReportA, save the current theme.`,E:`Publish ReportA to Power BI.`}},answer:[`A`,`D`],alert:``,explanation:`In Power BI Desktop, use View > Themes > Save current theme on ReportA to export the custom theme as a JSON file. Then, in the Power BI service, open DashboardA, select Edit > Dashboard theme, choose Custom and Upload JSON theme to apply the same theme.

This reuses the existing theme definition instead of recreating it, which minimizes effort.`,incorrects_explanation:`• B: The community theme gallery is for sharing themes publicly; it is not needed to apply a theme to your dashboard.
• C: Creating a custom theme manually in the dashboard means re-entering all colors, which is more effort.
• E: Publishing the report does not apply its theme to the dashboard.`,referencies:`Microsoft Learn – Use report themes in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes)
Microsoft Learn – Use dashboard themes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-themes)`},469:{question:`You plan to use Power BI Desktop to create a bug tracking dashboard that will pull data from Analytics in Azure DevOps.

From Power BI Desktop, you need to configure a data connector to authenticate to Azure DevOps. The solution must meet the following requirements:

• Use Analytics views.
• Filter data from the cloud.

Which connector should you use?`,options:{type:`single`,answers:{A:`OData queries`,B:`Azure DevOps (Boards only)`,C:`Azure DevOps Server (Boards only)`,D:`OData feed`}},answer:`B`,alert:``,explanation:`The Azure DevOps (Boards only) connector (the Power BI Data Connector for Azure DevOps Services) connects to the cloud service and exposes Analytics views. Analytics views define the filters and fields server-side, so data is filtered in Azure DevOps before it is loaded into Power BI.`,incorrects_explanation:`• A: OData queries are a technique for querying Analytics, not a connector that uses Analytics views.
• C: Azure DevOps Server (Boards only) targets the on-premises Azure DevOps Server, not the cloud service.
• D: The generic OData feed connector queries the Analytics OData endpoint directly and does not use Analytics views.`,referencies:`Microsoft Learn – Connect to Analytics with the Power BI Data Connector (https://learn.microsoft.com/en-us/azure/devops/report/powerbi/data-connector-connect)
Microsoft Learn – What are Analytics views? (https://learn.microsoft.com/en-us/azure/devops/report/powerbi/what-are-analytics-views)`},470:{question:`You have a data source that contains a column. The column contains case-sensitive data. You have a Power BI semantic model in DirectQuery mode. You connect to the model and discover that it contains undefined values and errors.

You need to resolve the issue.

Solution: You normalize casing in the source query or Power Query Editor.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`The Power BI engine (VertiPaq/DAX) is case-insensitive, whereas many DirectQuery sources are case-sensitive. When values such as 'ABC' and 'abc' coexist, the engine and the source disagree on which values are equal, which can produce unexpected or undefined results and errors.

Normalizing the casing (for example with UPPER() in the source query or Text.Upper / Format > UPPERCASE in Power Query, which folds to the source) removes the ambiguity, so the issue is resolved.`,incorrects_explanation:`• B: Normalizing casing is the documented way to avoid case-sensitivity mismatches between the Power BI engine and a case-sensitive DirectQuery source.`,referencies:`Microsoft Learn – DirectQuery in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about)
Microsoft Learn – Power Query query folding (https://learn.microsoft.com/en-us/power-query/query-folding-basics)`},471:{question:`You have a Power BI report that contains one visual.

You need to provide users with the ability to change the visual type without affecting the view for other users.

What should you do?`,options:{type:`single`,answers:{A:`From Tabular Editor, create a new perspective.`,B:`From Report settings, select Personalize visuals.`,C:`From the Bookmarks pane, select Focus mode, and then select Add.`,D:`From Visual options in Report settings, select Use the modern visual header with updated styling options.`}},answer:`B`,alert:``,explanation:`Enabling Personalize visuals (Options > Report settings) lets report consumers change the visual type, swap measures or dimensions, and so on, directly in the report. Their changes affect only their own view and can be saved as personal bookmarks; the report for other users is unchanged.`,incorrects_explanation:`• A: Perspectives define subsets of model objects; they don't let users change a visual's type.
• C: Bookmarks capture a predefined report state; they don't let consumers change visual types themselves.
• D: The modern visual header is a prerequisite for the personalize icon to appear, but it does not enable personalization.`,referencies:`Microsoft Learn – Let users personalize visuals in a report (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-personalize-visuals)`},472:{question:`You have a Power BI semantic model named Model1 that runs in Import storage mode.

You need to reduce the size of Model1.

Which two actions should you perform? Each correct answer presents a complete solution. NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Summarize the detail data.`,B:`Change the active relationship between tables to an inactive relationship.`,C:`Optimize the column data types.`,D:`Upgrade to Power BI Premium.`,E:`Implement row-level security (RLS).`}},answer:[`A`,`C`],alert:``,explanation:`Import model size depends on the number of rows and columns and on column cardinality and data types. Summarizing (grouping) detail data to a higher grain reduces the number of rows, and optimizing column data types (for example, converting text keys to whole numbers or datetime to date) improves compression. Both are documented data reduction techniques.`,incorrects_explanation:`• B: Relationship state only affects filter propagation; it doesn't remove stored data.
• D: Premium raises the size limit but does not make the model smaller.
• E: RLS filters data at query time; all data is still stored in the model.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},473:{question:`You have a data source that contains a column. The column contains case-sensitive data. You have a Power BI semantic model in DirectQuery mode. You connect to the model and discover that it contains undefined values and errors.

You need to resolve the issue.

Solution: You implicitly convert the values into the required types.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`The issue is caused by a case-sensitivity mismatch between the case-insensitive Power BI engine and the case-sensitive source. Converting data types (implicitly or explicitly) does not change the casing of text values, so values that differ only by case still cause undefined results and errors. Normalizing the casing is the correct fix.`,incorrects_explanation:`• A: Type conversion does not address differences in text casing, which is the root cause.`,referencies:`Microsoft Learn – DirectQuery in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about)
Microsoft Learn – Data types in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-types)`},474:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have an on-premises data gateway. You need to reduce the amount of data sent through the gateway by semantic models that run in Import storage mode.

Solution: You increase Automatic page refresh intervals.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Automatic page refresh applies only to DirectQuery (and some live connection) sources; it re-queries the source from the report page. For Import models, the gateway is used only during semantic model refreshes, so changing automatic page refresh intervals has no effect on the data sent through the gateway.`,incorrects_explanation:`• A: Automatic page refresh is not supported for Import-mode data, so it cannot reduce gateway traffic for these models.`,referencies:`Microsoft Learn – Automatic page refresh in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-automatic-page-refresh)
Microsoft Learn – Data refresh in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)`},475:{question:`Note: This question is part of a series of questions that present the same scenario. Each question in the series contains a unique solution that might meet the stated goals. Some question sets might have more than one correct solution, while others might not have a correct solution. After you answer a question in this section, you will NOT be able to return to it. As a result, these questions will not appear in the review screen.

You have an on-premises data gateway. You need to reduce the amount of data sent through the gateway by semantic models that run in Import storage mode.

Solution: You configure incremental refresh.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`With incremental refresh, only the most recent partitions (the refresh window) are re-queried from the source on each refresh, instead of the whole table. For an on-premises source, that means far less data passes through the gateway per refresh.`,incorrects_explanation:`• B: Incremental refresh is specifically designed to reduce the volume of data queried and transferred during refresh.`,referencies:`Microsoft Learn – Incremental refresh and real-time data for semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview)`},476:{question:`You have a PBIX file that contains sensitive information. You need to secure the information to meet the following requirements:

• Only internal users must be able to open the file if the file is shared via email.
• Once the file is published, only internal users must be able to open the semantic model and the report downloaded from the Power BI service.

What should you do?`,options:{type:`single`,answers:{A:`Use a live connection for the file.`,B:`From the Power BI service, apply a sensitivity label.`,C:`Certify the semantic model and the report.`,D:`From Microsoft Power BI Desktop, apply a sensitivity label.`}},answer:`D`,alert:``,explanation:`A sensitivity label with encryption applied in Power BI Desktop protects the .pbix file itself, so if it is emailed only authorized (internal) users can open it. When the file is published, the label is applied to the resulting semantic model and report, and files downloaded from the service inherit the label and its protection.`,incorrects_explanation:`• A: A live connection does not encrypt or restrict access to the .pbix file.
• B: A label applied in the service does not protect the original .pbix file that may be shared by email before publishing.
• C: Certification is an endorsement, not a security control.`,referencies:`Microsoft Learn – Sensitivity labels in Power BI (https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-security-sensitivity-label-overview)
Microsoft Learn – Apply sensitivity labels in Power BI (https://learn.microsoft.com/en-us/power-bi/enterprise/service-security-apply-data-sensitivity-labels)`},477:{question:`You use Power Query Editor to preview the data shown in the following exhibit. (The exhibit is not available in the source: the first two rows do not contain data, and row 3 contains the column names metricorder, metric, actual and goal.)

You confirm that the data will always start on row 3, and row 3 will always contain the column names.

How should you shape the query? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{"First transformation":{1:`Remove Top Rows (remove 2 rows)`},"Second transformation":{1:`Use First Row as Headers`}}},answer:{"First transformation":`1`,"Second transformation":`1`},alert:`The images of the exhibit and the answer area could not be extracted from the PDF; the answer has been reconstructed from the original explanation.`,explanation:`Because the data always begins on row 3, first use Home > Remove Rows > Remove Top Rows and remove 2 rows. Row 3 (metricorder, metric, actual, goal) then becomes the first row.

Next, use Use First Row as Headers (Promote Headers) to turn that row into the column names, replacing Column1, Column2, and so on.`,incorrects_explanation:``,referencies:`Microsoft Learn – Remove or keep rows (https://learn.microsoft.com/en-us/power-query/remove-rows)
Microsoft Learn – Promote or demote column headers (https://learn.microsoft.com/en-us/power-query/table-promote-demote-headers)`},478:{question:`You have a Power BI semantic model that contains two tables named Dim Location and Fact Deliveries. The relationships between the tables are configured as shown in the following table.

image/PL-300/PL-300-options-478-1.png

The model contains one measure that has the following formula.

Deliveries = COUNTROWS ( 'Fact Deliveries' )

You need to create a measure that counts the deliveries by destination location. How should you complete the DAX expression? To answer, drag the appropriate functions to the correct targets. Each function may be used once, more than once, or not at all.

Deliveries by Destination = [Target 1] ([Deliveries], [Target 2] ('Dim Location'[Location ID], 'Fact Deliveries'[Destination Location ID]))`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-478-2.png`,answers:{1:`ALLSELECTED`,2:`CALCULATE`,3:`USERELATIONSHIP`,4:`CALCULATETABLE`,5:`CROSSFILTER`,6:`KEEPFILTERS`}},answer:{"Target 1":`2`,"Target 2":`3`},alert:``,explanation:`The relationship on Origin Location ID is active and the one on Destination Location ID is inactive. To count deliveries by destination, wrap the measure in CALCULATE and use USERELATIONSHIP as a filter modifier to activate the inactive relationship for that calculation:

Deliveries by Destination =
CALCULATE (
    [Deliveries],
    USERELATIONSHIP ( 'Dim Location'[Location ID], 'Fact Deliveries'[Destination
Location ID] )
)`,incorrects_explanation:``,referencies:`Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/en-us/dax/userelationship-function-dax)
Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)`},479:{question:`You have a Power BI semantic model named Model1 that runs in Import storage mode.

You need to reduce the size of Model1. The solution must NOT increase report query response times.

What should you do?`,options:{type:`single`,answers:{A:`Unpivot unnecessary columns.`,B:`Rename unnecessary columns.`,C:`Change Model1 to DirectQuery storage mode.`,D:`Remove unnecessary columns.`}},answer:`D`,alert:``,explanation:`Removing columns that aren't needed (vertical filtering) is the most effective data reduction technique for Import models: every column consumes memory and storage. It doesn't add query overhead, so report response times are not increased.`,incorrects_explanation:`• A: Unpivoting converts columns into rows and typically increases row count; it doesn't remove unneeded data.
• B: Renaming only changes metadata; the data size is unchanged.
• C: DirectQuery removes imported data but usually makes report queries slower, violating the requirement.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},480:{question:`You have an on-premises data gateway. You need to reduce the amount of data sent through the gateway by semantic models that run in Import storage mode.

Solution: You decrease the dashboard cache update frequency.

Does this meet the goal?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`For Import models, dashboard tile cache updates query the semantic model already stored in Power BI, not the on-premises source, so they don't use the gateway. The gateway is used only for semantic model refresh; to reduce gateway traffic you would reduce refresh frequency or the volume of data refreshed (for example, with incremental refresh).`,incorrects_explanation:`• A: Dashboard cache updates for Import models don't send data through the gateway.`,referencies:`Microsoft Learn – Data refresh in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)`},481:{question:`You have a Power BI semantic model that contains the following tables.

image/PL-300/PL-300-options-481.png

All the tables use the same data source. You need to reduce the number of limited relationships in the model by changing the storage mode of certain tables. The solution must NOT affect the latency of the data.

Which storage mode should you select for the Customer and Geography tables? To answer, select the appropriate options in the answer area. NOTE: Each correct selection is worth one point.`,options:{type:`hotspot`,subtype:`table`,answers:{Customer:{1:`DirectQuery`,2:`Dual`,3:`Import`},Geography:{1:`DirectQuery`,2:`Dual`,3:`Import`}}},answer:{Customer:`2`,Geography:`2`},alert:`Some sources give Geography = DirectQuery (the Dual–DirectQuery relationship from the same source is already regular). Dual is kept for both tables, as in the original, because it is the recommended practice for dimensions in composite models.`,explanation:`Survey Response is the only Import table, so its relationship with the DirectQuery Customer table is a limited (cross-source-group) relationship. Setting Customer to Dual makes it belong to both the Import and DirectQuery source groups, so its relationships with Survey Response (Import) and Sales (DirectQuery) are both regular. Queries that involve Sales still run in DirectQuery against the source, so data latency for the fact data is not affected.

Geography filters both fact tables through Customer. Setting it to Dual as well keeps the whole dimension chain consistent, so Geography → Customer → Survey Response can be resolved in the Import cache and Geography → Customer → Sales in DirectQuery, without introducing limited relationships. Importing Geography would change its latency, and leaving it DirectQuery would force the Survey Response path across source groups.`,incorrects_explanation:``,referencies:`Microsoft Learn – Manage storage mode in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode)
Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},482:{question:`You attempt to open a PBIX file in Microsoft Power BI Desktop and receive the following error message in Power Query Editor.

DataSource.Error: Could not find file D:\\Data.txt.

How should you resolve the issue?`,options:{type:`single`,answers:{A:`Change the file format to CSV.`,B:`Use an on-premises data gateway.`,C:`Change the file path of Data.txt.`,D:`Update the Microsoft OLE DB Provider client libraries on your client computer.`}},answer:`C`,alert:``,explanation:`The error means Power BI Desktop cannot find the source file at D:\\Data.txt — typically because the PBIX was opened on another computer or the file was moved or renamed. Update the source path (Transform data > Data source settings > Change Source, or edit the Source step in Power Query) to the file's current location.`,incorrects_explanation:`• A: The problem is the file's location, not its format.
• B: A gateway is used by the Power BI service to reach on-premises data, not by Power BI Desktop to find a local file.
• D: OLE DB providers are irrelevant to reading a text file that cannot be found.`,referencies:`Microsoft Learn – Data sources in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-sources)`},483:{question:`You have a Power BI semantic model that contains a table with the following columns.

image/PL-300/PL-300-options-483.png

Users only use the date portion of the TransactionDate value when performing data analysis.

You need to minimize the model size without affecting the analysis.

Which two actions should you perform? Each correct answer presents part of the solution. NOTE: Each correct selection is worth one point.`,options:{type:`multiple`,answers:{A:`Change the data type of the TransactionDate column to Date.`,B:`Remove the TransactionID column.`,C:`Remove the PostDate column.`,D:`Change the data type of the PostDate column to Date.`}},answer:[`A`,`C`],alert:`The question does not explicitly state which columns are used; A and C is kept (PostDate is considered unused), but some sources propose removing TransactionID.`,explanation:`Changing TransactionDate from Date/Time to Date drastically reduces its cardinality (one value per day instead of one per second), improving compression without affecting analysis, because users only use the date portion.

PostDate is a high-cardinality date/time column that is not used for analysis, so removing it reduces model size without any impact on reports.`,incorrects_explanation:`• B: TransactionID identifies each expense and can be needed for transaction-level analysis (e.g. counts, drill-down); removing it could affect analysis.
• D: Converting PostDate to Date reduces size less than removing the unused column.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},484:{question:`You have a Power BI report that contains a card. The card displays the value for year-to-date revenue.

You need to ensure that screen reader users can read the value when initially interacting with the card. The value must stay updated as the dataset is refreshed.

What should you do?`,options:{type:`single`,answers:{A:`Populate the alt text by using conditional formatting with a DAX measure.`,B:`Add the value to the chart title text.`,C:`Convert the card into a text box.`,D:`Populate the alt text with a static value.`}},answer:`A`,alert:``,explanation:`Screen readers announce a visual's alt text when the user first navigates to it. Alt text supports conditional formatting (fx), so you can bind it to a DAX measure such as "Year-to-date revenue is " & FORMAT([YTD Revenue], "$#,0"). The measure is re-evaluated after every refresh, so the announced value stays current.`,incorrects_explanation:`• B: The title is meant to name the visual; alt text is the accessibility property read first by screen readers.
• C: A text box shows static text and would not update with the dataset.
• D: Static alt text does not update when the data is refreshed.`,referencies:`Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports)`},485:{question:`You are creating a new semantic model in Microsoft Power BI Desktop. You connect to a recently used data source and receive an error message indicating that the password is expired.

You need to update the credentials for the data source.

What should you do?`,options:{type:`single`,answers:{A:`From the Modeling tab, select Manage Roles, and then add a role.`,B:`From Options, select Data Load, and then select Clear Cache.`,C:`From Power Query Editor, select Refresh Preview.`,D:`From Data source settings, select the data source, and then select Edit Permissions.`}},answer:`D`,alert:``,explanation:`Power BI Desktop stores data source credentials, which you manage in File > Options and settings > Data source settings. Select the data source, choose Edit Permissions, and then Edit the credentials to enter the new password.`,incorrects_explanation:`• A: Manage Roles configures row-level security, not data source credentials.
• B: Clearing the data cache doesn't change saved credentials.
• C: Refresh Preview reuses the stored (expired) credentials and fails again.`,referencies:`Microsoft Learn – Data sources in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-sources)`}};export{e as default};