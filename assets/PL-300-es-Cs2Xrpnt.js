var e={1:{question:`Debe abordar los problemas de los datos antes de crear el modelo de datos. ¿Qué debe hacer en Power Query Editor?`,options:{type:`single`,answers:{A:`Seleccionar Column distribution.`,B:`Seleccionar la columna sales_amount y aplicar un filtro de número.`,C:`Seleccionar Column profile y, a continuación, seleccionar la columna sales_amount.`,D:`Transformar la columna sales_amount para reemplazar los valores negativos por 0.`}},answer:`C`,alert:``,explanation:`El problema de los datos consiste en comprobar si hay importes de ventas negativos en los datos de ventas. El primer paso es inspeccionar los datos, no cambiarlos.

Column profile en Power Query Editor muestra estadísticas detalladas de la columna seleccionada (recuento, errores, vacíos, distintos, únicos, mínimo, máximo, promedio…) además de un gráfico de distribución de valores. Al seleccionar sales_amount puede ver de inmediato si el valor mínimo es negativo y cuántas filas de ese tipo existen.`,incorrects_explanation:`• A: Column distribution solo muestra recuentos de valores distintos/únicos y un histograma (histogram) de frecuencias por columna; no muestra las estadísticas de mínimo/máximo necesarias para detectar valores negativos.
• B: Un filtro de número quita o conserva filas; cambia los datos en lugar de comprobar su calidad.
• D: Reemplazar los valores negativos es una transformación correctiva que da por hecho que ya se conocen el problema y la corrección; el requisito es comprobar los datos.`,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},2:{question:`Debe crear una columna calculada (calculated column) para mostrar el mes según los requisitos de informes. ¿Qué expresión DAX debe usar?`,options:{type:`single`,answers:{A:`FORMAT('Date'[date], "MMM YYYY")`,B:`FORMAT('Date'[date], "M YY")`,C:`FORMAT('Date'[date_id], "MMM") & "" & FORMAT('Date'[year], "#")`,D:`FORMAT('Date'[date_id], "MMM YYYY")`}},answer:`A`,alert:``,explanation:`El requisito es mostrar el mes como en el ejemplo "Feb 2020". La cadena de formato (format string) "MMM YYYY" devuelve la abreviatura de tres letras del mes seguida del año de cuatro dígitos.

Debe aplicarse a 'Date'[date], que es la única columna con el tipo de datos Date. 'Date'[date_id] es un entero en formato yyyymmdd, por lo que las cadenas de formato de fecha no lo interpretan como una fecha.`,incorrects_explanation:`• B: "M YY" devuelve "2 20" en lugar de "Feb 2020".
• C: date_id es un entero (yyyymmdd), no una fecha, por lo que "MMM" no devuelve el nombre del mes; además, la concatenación no tiene ningún espacio entre el mes y el año.
• D: date_id es una clave de tipo entero (p. ej., 20200215), por lo que aplicarle una cadena de formato (format string) de fecha no devuelve el mes y el año correctos.`,referencies:`Microsoft Learn – FORMAT function (DAX) (https://learn.microsoft.com/en-us/dax/format-function-dax)
Microsoft Learn – Custom date and time formats for the FORMAT function (https://learn.microsoft.com/en-us/dax/custom-date-and-time-formats-for-the-format-function)`},3:{question:`Debe crear la relación necesaria para el objeto visual (visual) de los ejecutivos. ¿Qué debe hacer antes de poder crear la relación?`,options:{type:`single`,answers:{A:`Cambiar el tipo de datos de Sales[region_id] a Whole Number.`,B:`En la tabla Sales, agregar una medida (measure) para SUM(sales_amount).`,C:`Cambiar el tipo de datos de Sales[sales_id] a Text.`,D:`Cambiar el tipo de datos de Sales[region_id] a Decimal Number.`}},answer:`A`,alert:``,explanation:`Los ejecutivos necesitan un objeto visual (visual) que muestre las ventas por región, por lo que Sales debe relacionarse con Sales_Region mediante region_id. En el esquema de origen, Sales_Region[region_id] es Integer, pero Sales[region_id] es Varchar.

Las columnas usadas en una relación deben tener el mismo tipo de datos. Al cambiar Sales[region_id] a Whole Number, coincide con Sales_Region[region_id], por lo que se puede crear la relación de uno a varios (one-to-many).`,incorrects_explanation:`• B: Una medida (measure) se usa para cálculos en objetos visuales (visuals); no influye en si se puede crear una relación.
• C: sales_id no interviene en la relación con la tabla de regiones.
• D: Decimal Number seguiría sin coincidir con el tipo Whole Number de Sales_Region[region_id], y los tipos decimales no son adecuados para las claves.`,referencies:`Microsoft Learn – Create and manage relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-create-and-manage-relationships)
Microsoft Learn – Data types in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-types)`},4:{question:`¿Qué debe crear para cumplir los requisitos de informes del departamento de ventas?`,options:{type:`single`,answers:{A:`una medida (measure) que use la fórmula SUM(Sales[sales_id])`,B:`una columna calculada (calculated column) que use la fórmula COUNTA(Sales[sales_id])`,C:`una medida (measure) que use la fórmula COUNTROWS(Sales)`,D:`una columna calculada (calculated column) que use la fórmula SUM(Sales[sales_id])`}},answer:`C`,alert:``,explanation:`El departamento de ventas necesita informes que contengan el número de transacciones de ventas. Cada fila de Sales es una transacción, por lo que COUNTROWS(Sales) devuelve el número de transacciones.

Debe ser una medida (measure) para que se evalúe dinámicamente en el contexto de filtro (filter context) de cada objeto visual (visual) (por región, mes, etc.).`,incorrects_explanation:`• A: Sumar un identificador devuelve un número sin sentido, no un recuento de transacciones.
• B: Una columna calculada (calculated column) se calcula por fila durante la actualización (refresh) y almacena el mismo total de toda la tabla en cada fila; no responde a los filtros del informe como lo hace una medida (measure).
• D: Combina ambos problemas: una suma de identificadores sin sentido almacenada en una columna calculada.`,referencies:`Microsoft Learn – COUNTROWS function (DAX) (https://learn.microsoft.com/en-us/dax/countrows-function-dax)
Microsoft Learn – Create measures for data analysis in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures)`},5:{question:`Debe crear una relación entre la tabla WeeklyReturns y la tabla Date para cumplir los requisitos de informes de los gerentes regionales. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`En la tabla WeeklyReturns, crear una nueva columna calculada (calculated column) denominada date_id con el formato yyyymmdd y usar la columna calculada para crear una relación con la tabla Date.`,B:`Agregar los datos de WeeklyReturns a la tabla Sales mediante funciones DAX RELATED.`,C:`Crear una nueva tabla basada en la tabla Date donde date_id sea único y, a continuación, crear una relación de varios a varios (many-to-many) con WeeklyReturns.`}},answer:`A`,alert:``,explanation:`Los gerentes regionales necesitan analizar las ventas y devoluciones semanales. WeeklyReturns solo tiene week_id (yyyyww), que no es único en la tabla Date (la columna week se repite para cada día de la semana), por lo que no se puede usar para una relación de uno a varios (one-to-many).

Derivar un date_id (yyyymmdd, p. ej., el primer día de cada semana) en WeeklyReturns genera una clave que coincide con la columna única Date[date_id]. Entonces se puede crear una relación estándar de uno a varios de Date a WeeklyReturns, y tanto Sales como WeeklyReturns se pueden analizar por la misma columna Date[week].`,incorrects_explanation:`• B: RELATED recupera valores a través de una relación existente; no puede crear una, y combinar las devoluciones en Sales no se ajusta a la granularidad de los datos.
• C: Date[date_id] ya es único, por lo que una tabla nueva no aporta nada, y una relación de varios a varios (many-to-many) es innecesaria y menos eficiente que una relación normal de uno a varios (one-to-many).`,referencies:`Microsoft Learn – Create and manage relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-create-and-manage-relationships)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},6:{question:`Debe crear una visualización de KPI para cumplir los requisitos de informes de los gerentes de ventas. ¿Cómo debe crear la visualización? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-6.png`,answers:{Indicator:{1:`Date[month]`,2:`Sales[sales_amount]`,3:`Sales[sales_id]`,4:`Targets[sales_target]`,5:`Weekly_Returns[total_returns]`},"Trend axis":{1:`Date[month]`,2:`Sales[sales_amount]`,3:`Sales[sales_id]`,4:`Targets[sales_target]`,5:`Weekly_Returns[total_returns]`},"Target goals":{1:`Date[month]`,2:`Sales[sales_amount]`,3:`Sales[sales_id]`,4:`Targets[sales_target]`,5:`Weekly_Returns[total_returns]`}}},answer:{Indicator:`2`,"Trend axis":`1`,"Target goals":`4`},alert:``,explanation:`Los gerentes de ventas necesitan un objeto visual (visual) para analizar el rendimiento de las ventas frente a los objetivos de ventas. En un objeto visual de KPI:

• Indicator es el valor que se mide: el importe de ventas, Sales[sales_amount].
• Trend axis es el campo de tiempo usado para dibujar la tendencia de fondo: Date[month].
• Target goals es el valor con el que se compara el indicador: Targets[sales_target].`,incorrects_explanation:``,referencies:`Microsoft Learn – Create key performance indicator (KPI) visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-kpi)`},7:{question:`Debe proporcionar una solución para ofrecer a los gerentes de ventas el acceso necesario. ¿Qué debe incluir en la solución?`,options:{type:`single`,answers:{A:`Crear un rol de seguridad que tenga un filtro de tabla en la tabla Sales_Manager donde username = USERNAME().`,B:`Crear un rol de seguridad que tenga un filtro de tabla en la tabla Region_Manager donde sales_manager_id = USERPRINCIPALNAME().`,C:`Crear un rol de seguridad que tenga un filtro de tabla en la tabla Sales_Manager donde name = USERNAME().`,D:`Crear un rol de seguridad que tenga un filtro de tabla en la tabla Sales_Manager donde username = sales_manager_id.`}},answer:`A`,alert:``,explanation:`Los gerentes de ventas solo deben ver los datos de ventas de su propia región, lo que requiere seguridad de nivel de fila (row-level security) dinámica. El rol filtra la tabla Sales_Manager comparando su columna username con la identidad del usuario actual; después, el filtro se propaga a través de Region_Manager y las tablas de regiones hasta Sales.

[username] = USERNAME()

En el servicio Power BI, USERNAME() devuelve el nombre principal de usuario (UPN), el mismo valor que USERPRINCIPALNAME(), por lo que coincide con una columna username que almacena los nombres de inicio de sesión de los usuarios.`,incorrects_explanation:`• B: sales_manager_id es una clave de tipo entero; nunca es igual al UPN que devuelve USERPRINCIPALNAME().
• C: La columna name contiene un nombre para mostrar, que no coincide con el UPN que devuelve USERNAME().
• D: Compara dos columnas de la misma fila y no usa la identidad del usuario actual, por lo que no es seguridad dinámica.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Row-level security (RLS) guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance)
Microsoft Learn – USERNAME function (DAX) (https://learn.microsoft.com/en-us/dax/username-function-dax)`},8:{question:`Debe crear relaciones para cumplir los requisitos de informes del departamento de servicio al cliente. ¿Qué debe crear?`,options:{type:`single`,answers:{A:`una tabla de fechas (date table) adicional denominada ShipDate, una relación de uno a varios (one-to-many) de Sales[sales_date_id] a Date[date_id] y una relación de uno a varios de Sales[sales_ship_date_id] a ShipDate[date_id]`,B:`una tabla de fechas (date table) adicional denominada ShipDate, una relación de varios a varios (many-to-many) de Sales[sales_date_id] a Date[date_id] y una relación de varios a varios de Sales[sales_ship_date_id] a ShipDate[date_id]`,C:`una relación de uno a varios (one-to-many) de Date[date_id] a Sales[sales_date_id] y otra relación de uno a varios de Date[date_id] a WeeklyReturns[week_id]`,D:`una relación de uno a varios (one-to-many) de Sales[sales_date_id] a Date[date_id] y una relación de uno a varios de Sales[sales_ship_date_id] a Date[date_id]`,E:`una relación de uno a varios (one-to-many) de Date[date_id] a Sales[sales_date_id] y otra relación de uno a varios de Date[date_id] a Sales[sales_ship_date_id]`}},answer:`A`,alert:``,explanation:`El departamento de servicio al cliente necesita un objeto visual (visual) que se pueda filtrar tanto por el mes de venta como por el mes de envío de forma independiente. Date es aquí una dimensión realizadora de roles (role-playing dimension) (fecha de venta y fecha de envío).

Solo puede haber una relación activa entre dos tablas. Agregar una segunda tabla de fechas (date table), ShipDate, permite dos relaciones activas de uno a varios (one-to-many) (Date → Sales en sales_date_id y ShipDate → Sales en sales_ship_date_id), de modo que los usuarios pueden colocar una segmentación de datos (slicer) en cada tabla y filtrar por ambos meses al mismo tiempo sin DAX.`,incorrects_explanation:`• B: date_id es único en las tablas de fechas (date tables), por lo que las relaciones son de uno a varios (one-to-many), no de varios a varios (many-to-many).
• C: No relaciona la fecha de envío en absoluto, y week_id (yyyyww) no coincide con date_id (yyyymmdd).
• D: Dos relaciones entre Sales y la misma tabla Date: solo una puede estar activa, por lo que la relación de la fecha de envío estaría inactiva y no podría usarla una segmentación de datos (slicer).
• E: El mismo problema que D: la segunda relación estaría inactiva y requeriría USERELATIONSHIP en las medidas (measures), por lo que no es posible el filtrado independiente por ambas fechas en un objeto visual (visual).`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (role-playing dimensions) (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive)`},9:{question:`Publica el modelo semántico (semantic model) en el servicio Power BI. Para cada una de las siguientes afirmaciones, seleccione Sí si la afirmación es verdadera. De lo contrario, seleccione No.

NOTA: Cada selección correcta vale un punto.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-9.png`,answers:{1:`Necesita una puerta de enlace de datos local (on-premises data gateway) para actualizar el modelo semántico (semantic model).`,2:`Debe configurar una actualización programada (scheduled refresh) del modelo semántico (semantic model).`,3:`Puede usar la autenticación Basic en el modelo semántico (semantic model) para conectarse a los datos.`}},answer:{1:!0,2:!0,3:!0},alert:`La respuesta no estaba en el PDF original; se ha determinado a partir del caso (orígenes de SQL Server locales, modo Import). La segunda afirmación es discutible (el modelo podría actualizarse manualmente), pero se necesita una actualización programada (scheduled refresh) para mantener los datos al día.`,explanation:`Los datos de Litware proceden de bases de datos de SQL Server locales, archivos de Excel y archivos de texto. Para acceder a cualquier origen local desde el servicio Power BI se debe usar una puerta de enlace de datos local (on-premises data gateway), por lo que se requiere una puerta de enlace para actualizar el modelo.

El modelo importa los datos, por lo que solo refleja los cambios del origen cuando se actualiza. Para mantener los informes al día sin intervención manual, se debe configurar una actualización programada (scheduled refresh).

Para un origen de datos (data source) de SQL Server configurado en la puerta de enlace, los métodos de autenticación admitidos son Windows y Basic (autenticación de SQL Server con un nombre de usuario y una contraseña de base de datos), por lo que se puede usar la autenticación Basic.`,incorrects_explanation:``,referencies:`Microsoft Learn – What is an on-premises data gateway? (https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem)
Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh)
Microsoft Learn – Manage your data source - SQL Server (https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-enterprise-manage-sql)`},10:{question:`Debe obtener datos de las tablas de Microsoft SQL Server. ¿Qué debe usar para configurar la conexión?`,options:{type:`single`,answers:{A:`Import que use una cuenta de Microsoft`,B:`DirectQuery que use las credenciales del usuario final`,C:`DirectQuery que use una credencial de base de datos`,D:`Import que use una credencial de base de datos`}},answer:`D`,alert:`El original indicaba B (DirectQuery con credenciales del usuario final). El caso no requiere datos en tiempo real, y la seguridad por región se implementa con RLS en el modelo de Power BI (Q7), por lo que la respuesta más defendible es D: Import con una credencial de base de datos (coherente con la autenticación Basic de Q9).`,explanation:`Nada en el caso práctico requiere datos en tiempo real, y el modelo necesita características que funcionan mejor en modo Import (columnas calculadas (calculated columns) como el mes con formato, tablas de fechas (date tables) adicionales, RLS definida en Power BI). El modo Import también ofrece el mejor rendimiento de consultas.

La seguridad para los gerentes de ventas se implementa con seguridad de nivel de fila (row-level security) en el modelo de Power BI (un rol que filtra Sales_Manager por USERNAME()), no en SQL Server, por lo que no es necesario pasar la identidad del usuario final a la base de datos. La conexión a SQL Server usa una credencial de base de datos (autenticación de SQL Server, es decir, autenticación Basic en la puerta de enlace (gateway)).`,incorrects_explanation:`• A: Una cuenta de Microsoft no es un método de autenticación para una conexión a SQL Server local.
• B: DirectQuery con SSO solo es necesario cuando las reglas de seguridad se aplican en la base de datos de origen; aquí la RLS está definida en el modelo de Power BI, y el SSO a SQL Server local también requeriría configurar Kerberos en la puerta de enlace (gateway).
• C: DirectQuery no es necesario porque no hay ningún requisito de datos casi en tiempo real, y limita el modelado y el rendimiento en comparación con Import.`,referencies:`Microsoft Learn – Semantic model modes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand)
Microsoft Learn – Manage your data source - SQL Server (https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-enterprise-manage-sql)`},11:{question:`Combina los datos de Sales_Region, Region_Manager, Sales_Manager y Manager en una sola tabla denominada Region. ¿Qué debe hacer a continuación para cumplir los requisitos de informes de los ejecutivos?`,options:{type:`single`,answers:{A:`Aplicar seguridad de nivel de fila (row-level security, RLS) a la tabla Region según el nombre de usuario del gerente de ventas.`,B:`Configurar una relación bidireccional (bi-directional) entre Region y Sales_Region.`,C:`Crear una columna calculada (calculated column) de DAX que recupere el gerente regional de la tabla WeeklyReturns según la columna sales_region_id.`,D:`En la tabla Region, crear una jerarquía (hierarchy) que tenga el nombre del gerente y, después, el nombre del gerente de ventas.`}},answer:`D`,alert:`Pregunta imprecisa: ninguna opción está directamente vinculada al objeto visual (visual) de ventas por región; D es la opción más defendible y la respuesta habitual.`,explanation:`Los ejecutivos necesitan un objeto visual (visual) que muestre las ventas por región. Tras desnormalizar las tablas de regiones y gerentes en una única dimensión Region, el siguiente paso del modelado es crear una jerarquía (hierarchy) en esa tabla para que los ejecutivos puedan analizar las ventas por región y explorar en profundidad (drill down) los niveles de gestión (gerente → gerente de ventas).`,incorrects_explanation:`• A: La RLS por nombre de usuario del gerente de ventas responde al requisito de los gerentes de ventas, no al de los ejecutivos, y restringiría el acceso de los ejecutivos a todas las regiones.
• B: Sales_Region se combinó en Region y ya no existe como tabla independiente en el modelo, por lo que no hay nada con lo que relacionarla.
• C: La información del gerente ya está en Region tras la combinación; recuperarla de WeeklyReturns es redundante y no hay ninguna relación que lo permita.`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},12:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Crea un parámetro denominado DataSourceExcel que contiene el nombre de archivo y la ubicación de un origen de datos (data source) de Microsoft Excel. Debe actualizar la consulta para que haga referencia al parámetro en lugar de a varias copias codificadas de forma rígida de la ubicación en cada definición de consulta.

Solución: En el código M de Power Query, reemplaza las referencias al archivo de Excel por DataSourceExcel.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`Reemplazar la ruta de archivo codificada de forma rígida en el código M (por ejemplo, en el paso Source) por el nombre del parámetro hace que todas las consultas usen el valor almacenado en DataSourceExcel. Si cambia la ubicación del archivo, solo es necesario actualizar el valor del parámetro.

Source = Excel.Workbook(File.Contents(DataSourceExcel), null, true)`,incorrects_explanation:`• B: Hacer referencia a un parámetro en el código M es exactamente la forma en que los parámetros de consulta están pensados para centralizar la configuración del origen de datos (data source).`,referencies:`Microsoft Learn – Using parameters (Power Query) (https://learn.microsoft.com/en-us/power-query/power-query-query-parameters)`},13:{question:`Debe crear un objeto visual (visual) como se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-13.png

El color del indicador de Total Sales se basará en % Growth to Last Year. La solución debe usar únicamente los cálculos existentes. ¿Cómo debe configurar el objeto visual? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"Conditional formatting":{1:`Background color`,2:`Data bars`,3:`Font color`,4:`Icons`,5:`Web URL`},"Format by":{1:`Color scale`,2:`Field value`,3:`Rules`}}},answer:{"Conditional formatting":`1`,"Format by":`3`},alert:``,explanation:`En la ilustración, el fondo de las celdas de Total Sales está coloreado en bandas discretas (verde, amarillo, rojo), por lo que el tipo de formato condicional (conditional formatting) es Background color.

Format by Rules permite basar el formato en otro campo (% Growth to Last Year) y asignar un color específico a cada rango de valores (p. ej., ≥ 65% verde, 60%–65% amarillo, < 60% rojo). Color scale produciría un degradado, y Field value requeriría una nueva medida (measure) que devolviera un color, lo que no está permitido porque solo se pueden usar los cálculos existentes.`,incorrects_explanation:``,referencies:`Microsoft Learn – Apply conditional formatting in tables and matrixes (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting)`},14:{question:`Está creando una medida rápida (quick measure) como se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-14.png

Debe crear una medida de promedio móvil mensual para Sales a lo largo del tiempo. ¿Cómo debe configurar el cálculo de la medida rápida? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"Base value":{1:`Month`,2:`Total Cost`,3:`Total Order Qty`,4:`Total Sales`,5:`Year`},Date:{1:`Date`,2:`Month`,3:`Total Sales`,4:`Year`},Period:{1:`Days`,2:`Months`,3:`Quarters`,4:`Years`}}},answer:{"Base value":`4`,Date:`1`,Period:`2`},alert:``,explanation:`La medida rápida (quick measure) Rolling average calcula el promedio de un valor base durante un número de períodos antes y/o después de cada fecha.

• Base value: la medida que se va a promediar, Total Sales.
• Date: un campo de fecha, la columna Date (jerarquía (hierarchy)) de la tabla Sales.
• Period: Months, porque el promedio móvil debe ser mensual.`,incorrects_explanation:``,referencies:`Microsoft Learn – Use quick measures for common calculations (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-quick-measures)`},15:{question:`Está creando un informe de análisis que consumirá datos de las tablas que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-15.png

Hay una relación entre las tablas. No hay requisitos de informes sobre employee_id y employee_photo. Debe optimizar el modelo de datos. ¿Qué debe configurar para employee_id y employee_photo? Para responder, seleccione las opciones adecuadas en el área de respuesta.`,options:{type:`hotspot`,subtype:`table`,answers:{Employee_id:{1:`Change Type`,2:`Delete`,3:`Hide`,4:`Sort`},Employee_photo:{1:`Change Type`,2:`Delete`,3:`Hide`,4:`Sort`}}},answer:{Employee_id:`3`,Employee_photo:`2`},alert:`El original indicaba "Disable load" para employee_photo, pero esa opción no existe en el área de respuesta (Change Type, Delete, Hide, Sort). La respuesta correcta es Delete: quitar la columna reduce el tamaño del modelo.`,explanation:`employee_id es la clave que usa la relación entre Sales y Employee, por lo que no se puede quitar. Como no tiene uso en los informes, debe ocultarse en la vista de informe para que los autores de informes no la vean.

employee_photo es una columna binaria que no usa ninguna relación ni requisito de informes. Eliminarla (quitarla) del modelo reduce el tamaño del modelo y el tiempo de actualización (refresh).`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},16:{question:`Está configurando un modelo de datos de Microsoft Power BI para permitir que los usuarios formulen preguntas en lenguaje natural mediante Q&A. Tiene una tabla denominada Customer que contiene la siguiente medida (measure).

Customer Count = DISTINCTCOUNT(Customer[CustomerID])

Los usuarios suelen referirse a los clientes como suscriptores. Debe asegurarse de que los usuarios puedan obtener un resultado útil para "subscriber count" mediante Q&A. La solución debe minimizar el tamaño del modelo. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Agregar una descripción "subscriber count" a la medida (measure) Customer Count.`,B:`Establecer Summarize By en None para la columna CustomerID.`,C:`Agregar una descripción "Subscriber" a la tabla Customer.`,D:`Agregar un sinónimo (synonym) "subscriber" a la tabla Customer.`}},answer:`D`,alert:``,explanation:`Q&A usa el esquema lingüístico del modelo, incluidos los sinónimos (synonyms), para asignar los términos de los usuarios a tablas, columnas y medidas (measures). Agregar "subscriber" como sinónimo de la tabla Customer permite que Q&A interprete "subscriber count" como "customer count" y use la medida existente.

Un sinónimo es solo metadatos, por lo que no aumenta el tamaño del modelo.`,incorrects_explanation:`• A: Las descripciones se muestran como información sobre herramientas (tooltip) a modo de documentación; Q&A no las usa para resolver términos.
• B: Summarize By establece la agregación (aggregation) predeterminada de una columna; no enseña a Q&A ningún vocabulario nuevo.
• C: La descripción de una tabla es documentación y no influye en cómo Q&A interpreta las preguntas.`,referencies:`Microsoft Learn – Best practices to optimize Q&A in Power BI (https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-best-practices)
Microsoft Learn – Intro to Q&A tooling to train Power BI Q&A (https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-tooling-intro)`},17:{question:`Tiene un informe de Microsoft Power BI. El tamaño del archivo PBIX es de 550 MB. Se accede al informe mediante un área de trabajo (workspace) de aplicación (app) en una capacidad (capacity) compartida de powerbi.com. El informe usa un conjunto de datos (dataset) importado que contiene una tabla de hechos (fact table). La tabla de hechos contiene 12 millones de filas. El conjunto de datos está programado para actualizarse dos veces al día, a las 08:00 y a las 17:00. El informe es una sola página que contiene 15 objetos visuales (visuals) personalizados y 10 objetos visuales predeterminados.

Los usuarios dicen que el informe tarda en cargar los objetos visuales cuando acceden al informe e interactúan con él. Debe recomendar una solución para mejorar el rendimiento del informe. ¿Qué debe recomendar?`,options:{type:`single`,answers:{A:`Dividir los objetos visuales (visuals) en varias páginas.`,B:`Implementar seguridad de nivel de fila (row-level security, RLS).`,C:`Reemplazar los objetos visuales (visuals) predeterminados por objetos visuales personalizados.`,D:`Aumentar el número de veces que se actualiza el conjunto de datos (dataset).`}},answer:`A`,alert:``,explanation:`La única página contiene 25 objetos visuales (visuals). Cada objeto visual envía su propia consulta y debe representarse cuando se carga la página o el usuario interactúa con él, lo que constituye una de las causas más comunes de lentitud en los informes.

Dividir los objetos visuales entre varias páginas específicas reduce el número de consultas y el trabajo de representación por página, lo que mejora los tiempos de carga e interacción.`,incorrects_explanation:`• B: RLS es una característica de seguridad; agrega sobrecarga de filtrado y no mejora el rendimiento de la representación.
• C: Los objetos visuales (visuals) personalizados suelen ser más lentos que los principales, por lo que esto empeoraría el rendimiento.
• D: La frecuencia de actualización (refresh) afecta a la vigencia de los datos, no al tiempo necesario para consultar y representar los objetos visuales.`,referencies:`Microsoft Learn – Optimization guide for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-optimization)
Microsoft Learn – Use Performance Analyzer to examine report element performance (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-performance-analyzer)`},18:{question:`Tiene cuatro regiones de ventas. Cada región tiene varios gerentes de ventas. Implementa seguridad de nivel de fila (row-level security, RLS) en un modelo de datos. Asigna las listas de distribución correspondientes a cada rol.

Tiene informes de ventas que permiten el análisis por región. Los gerentes de ventas pueden ver los registros de ventas de su región. Se impide que los gerentes de ventas vean registros de otras regiones.

Un gerente de ventas cambia a otra región. Debe asegurarse de que el gerente de ventas pueda ver los datos de ventas correctos. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Desde Microsoft Power BI Desktop, editar la configuración Row-Level Security de los informes.`,B:`Cambiar el tipo de licencia de Microsoft Power BI del gerente de ventas.`,C:`Administrar los permisos del conjunto de datos (dataset) subyacente.`,D:`Solicitar que se agregue al gerente de ventas al grupo de Azure Active Directory correcto.`}},answer:`D`,alert:``,explanation:`Los roles de RLS se asignan a grupos (listas de distribución), por lo que el acceso de un usuario viene determinado por su pertenencia a grupos. Cuando un gerente de ventas pasa a otra región, solo es necesario agregarlo al grupo de la nueva región (y quitarlo del anterior) en Microsoft Entra ID (Azure AD). Los roles y el modelo no cambian.`,incorrects_explanation:`• A: Editar las definiciones de los roles cambia el filtro para todos los miembros del rol y no es necesario para trasladar a un usuario.
• B: El tipo de licencia determina qué características puede usar un usuario, no qué filas puede ver.
• C: Los permisos del conjunto de datos (dataset) (Read, Build, Reshare) no controlan qué filtros de roles de RLS se aplican a un usuario.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)`},19:{question:`Tiene un panel (dashboard) de Microsoft Power BI. El informe usado para crear el panel usa un conjunto de datos (dataset) importado desde un origen de datos (data source) de Microsoft SQL Server. El panel se muestra en la ilustración.

image/PL-300/PL-300-options-19.png

¿Qué ocurrió a las 12:03:06 PM?`,options:{type:`single`,answers:{A:`Un usuario presionó F5.`,B:`Se agregó una nueva transacción al origen de datos (data source).`,C:`Un usuario agregó un comentario a un icono (tile).`,D:`Se actualizó la caché de iconos (tiles) del panel (dashboard).`}},answer:`D`,alert:``,explanation:`La etiqueta "Refreshed: 12:03:06 PM" del icono (tile) muestra cuándo se actualizaron por última vez los datos en caché del icono. Los iconos del panel (dashboard) muestran resultados de consultas en caché, y el servicio Power BI actualiza la caché de iconos después de una actualización (refresh) del conjunto de datos (dataset) (o a petición mediante Refresh dashboard tiles).`,incorrects_explanation:`• A: Volver a cargar la página del explorador muestra los iconos (tiles) en caché; no actualiza la caché de iconos ni cambia la marca de tiempo.
• B: Con un conjunto de datos (dataset) importado, los cambios en el origen no son visibles hasta que se actualiza el conjunto de datos, por lo que una nueva transacción no actualiza el icono.
• C: Los comentarios son una característica de colaboración y no afectan a los datos del icono ni a su hora de actualización (refresh).`,referencies:`Microsoft Learn – Data refresh in Power BI (tile refresh) (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)`},20:{question:`Tiene un informe que contiene cuatro páginas. Cada página contiene segmentaciones de datos (slicers) para los mismos cuatro campos. Los usuarios informan de que, cuando seleccionan valores en una segmentación de datos de una página, los objetos visuales (visuals) no se actualizan en todas las páginas.

Debe recomendar una solución para asegurarse de que los usuarios puedan seleccionar un valor una sola vez para filtrar los resultados en todas las páginas. ¿Cuáles son dos posibles recomendaciones para lograr este objetivo? Cada respuesta correcta presenta una solución completa.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Sincronizar las segmentaciones de datos (slicers) entre las páginas.`,B:`Reemplazar las segmentaciones de datos (slicers) por filtros de nivel de página.`,C:`Reemplazar las segmentaciones de datos (slicers) por filtros de nivel de objeto visual (visual).`,D:`Crear un marcador (bookmark) para cada valor de la segmentación de datos (slicer).`,E:`Reemplazar las segmentaciones de datos (slicers) por filtros de nivel de informe.`}},answer:[`A`,`E`],alert:``,explanation:`Sync slicers permite que una selección en una segmentación de datos (slicer) de una página se aplique a las segmentaciones de datos sincronizadas de las demás páginas.

Un filtro de nivel de informe (Filters on all pages) aplica el valor seleccionado a todos los objetos visuales (visuals) de todas las páginas del informe.`,incorrects_explanation:`• B: Los filtros de nivel de página solo afectan a la página en la que se definen.
• C: Los filtros de nivel de objeto visual (visual) solo afectan a un único objeto visual.
• D: Los marcadores (bookmarks) capturan estados predefinidos; no permiten que los usuarios seleccionen cualquier valor una sola vez y filtren todas las páginas.`,referencies:`Microsoft Learn – Slicers in Power BI (sync slicers) (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-slicers)
Microsoft Learn – Add a filter to a report in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter)`},21:{question:`Publica un informe en un área de trabajo (workspace) denominada Customer Services. El informe identifica a los clientes que tienen posibles problemas de calidad de datos que el departamento de servicio al cliente de su empresa debe investigar.

Debe asegurarse de que los gerentes de servicio al cliente puedan crear listas de tareas en Microsoft Excel basadas en los datos. ¿Qué configuración del informe debe configurar?`,options:{type:`single`,answers:{A:`Don't allow end user to save filters on this report.`,B:`Change default visual interaction from cross highlighting to cross filtering.`,C:`Enable the updated filter pane, and show filters in the visual header for this report.`,D:`Allow users to add comments to this report.`,E:`Choose the type of data you allow your end users to export.`}},answer:`E`,alert:``,explanation:`Para crear listas de tareas en Excel, los gerentes deben poder exportar datos de los objetos visuales (visuals) del informe. La opción de configuración del informe Export data controla si los usuarios finales pueden exportar datos resumidos, datos resumidos y subyacentes, o ningún dato.`,incorrects_explanation:`• A: Controla si los usuarios pueden conservar sus selecciones de filtro; no tiene nada que ver con la exportación de datos.
• B: Controla cómo interactúan los objetos visuales (visuals) en el lienzo (canvas), no la exportación de datos.
• C: Cambia la interfaz de usuario de filtrado; no habilita la exportación a Excel.
• D: Los comentarios son para colaborar y no permiten exportar datos.`,referencies:`Microsoft Learn – Export data from visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-export-data)`},22:{question:`Tiene un informe que contiene tres páginas. Una de las páginas contiene una visualización de KPI. Debe filtrar todas las visualizaciones del informe excepto la visualización de KPI. ¿Qué dos acciones debe realizar? Cada respuesta correcta presenta parte de la solución.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Agregar la misma segmentación de datos (slicer) a cada página y configurar Sync slicers.`,B:`Editar las interacciones de la visualización de KPI.`,C:`Configurar un filtro de nivel de página.`,D:`Editar las interacciones de la segmentación de datos (slicer) que está en la misma página que la visualización de KPI.`,E:`Configurar un filtro de nivel de informe.`}},answer:[`A`,`D`],alert:``,explanation:`Agregar la misma segmentación de datos (slicer) a todas las páginas y sincronizarla hace que una sola selección filtre los objetos visuales (visuals) de las tres páginas.

Para excluir el KPI, seleccione la segmentación de datos de la página del KPI, elija Edit interactions y establezca la interacción con el objeto visual de KPI en None. Las interacciones se definen en el objeto visual que realiza el filtrado (la segmentación de datos).`,incorrects_explanation:`• B: Editar las interacciones propias del KPI controla cómo afecta el KPI a otros objetos visuales (visuals), no cómo afecta la segmentación de datos (slicer) al KPI.
• C: Un filtro de nivel de página solo afecta a una página, no a todo el informe.
• E: Un filtro de nivel de informe se aplica a todos los objetos visuales, y no se puede excluir de él un único objeto visual.`,referencies:`Microsoft Learn – Slicers in Power BI (sync slicers) (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-slicers)
Microsoft Learn – Change how visuals interact in a Power BI report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-visual-interactions)`},23:{question:`Tiene un archivo CSV que contiene quejas de usuarios. El archivo contiene una columna denominada Logged. Logged contiene la fecha y la hora en que se produjo cada queja. Los datos de Logged tienen el siguiente formato: 2018-12-31 at 08:59.

Debe poder analizar las quejas por la fecha registrada y usar una jerarquía de fechas (date hierarchy) integrada. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Cambiar el tipo de datos de la columna Logged a Date.`,B:`Aplicar una transformación para extraer los últimos 11 caracteres de la columna Logged y establecer el tipo de datos de la nueva columna en Date.`,C:`Crear una columna a partir de un ejemplo que comience con 2018-12-31 y establecer el tipo de datos de la nueva columna en Date.`,D:`Aplicar una transformación para extraer los primeros 11 caracteres de la columna Logged.`}},answer:`C`,alert:``,explanation:`Debido al literal "at", los valores de Logged son texto que no se puede convertir directamente en una fecha. Column from Examples infiere la transformación a partir del ejemplo 2018-12-31 y extrae la parte de fecha (el texto anterior a " at ").

Es necesario establecer el tipo de datos de la nueva columna en Date: solo las columnas Date o Date/Time obtienen la jerarquía de fechas (date hierarchy) integrada (auto date/time).`,incorrects_explanation:`• A: La conversión falla (errores) porque el texto contiene " at " y no es un formato de fecha reconocido.
• B: Los últimos 11 caracteres son "31 at 08:59", que es principalmente la parte de hora y no se puede convertir en una fecha.
• D: El valor extraído sigue siendo una columna de texto (con un espacio final), por lo que no hay ninguna jerarquía de fechas (date hierarchy) disponible.`,referencies:`Microsoft Learn – Add a column from examples in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-add-column-from-example)
Microsoft Learn – Auto date/time guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/auto-date-time)`},24:{question:`Tiene una base de datos de Azure SQL que contiene transacciones de ventas. La base de datos se actualiza con frecuencia. Debe generar informes a partir de los datos para detectar transacciones fraudulentas. Los datos deben ser visibles en un plazo de cinco minutos tras una actualización. ¿Cómo debe configurar la conexión de datos?`,options:{type:`single`,answers:{A:`Agregar una instrucción SQL.`,B:`Establecer el modo Data Connectivity en DirectQuery.`,C:`Establecer la opción de configuración Command timeout in minutes.`,D:`Establecer el modo Data Connectivity en Import.`}},answer:`B`,alert:``,explanation:`Con DirectQuery, los datos no se importan: cada objeto visual (visual) consulta Azure SQL Database directamente, por lo que los informes muestran los datos actuales y los cambios son visibles en cuestión de minutos sin depender de una programación de actualización (refresh).`,incorrects_explanation:`• A: Una instrucción SQL nativa define qué datos se recuperan, no su grado de actualización.
• C: El tiempo de espera del comando solo limita cuánto tiempo puede ejecutarse una consulta.
• D: El modo Import depende de actualizaciones programadas (scheduled refreshes) (8 al día con Pro, 48 con Premium), que no pueden garantizar una latencia de cinco minutos.`,referencies:`Microsoft Learn – DirectQuery in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about)
Microsoft Learn – Semantic model modes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand)`},25:{question:`Su empresa tiene afiliados que la ayudan a captar clientes. Crea un informe para los gerentes de afiliados de la empresa con el fin de ayudarlos a comprender el rendimiento de los afiliados. Los gerentes solicitan un objeto visual (visual) que muestre el valor total de las ventas de las últimas 50 transacciones de cada afiliado. Tiene un modelo de datos que contiene las siguientes tablas.

image/PL-300/PL-300-options-25-1.png

Debe desarrollar una medida (measure) para el objeto visual. ¿Cómo debe completar la expresión DAX? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.

Revenue Last 50 Transactions =
[Box 1] (
    [Box 2] (Transactions[Amount]),
    [Box 3] (50, Transactions, Transactions[Box 4]
    DESC)
)`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-25-2.png`,answers:{"Box 1":{1:`CALCULATE`,2:`CONCATENATEX`,3:`SUM`,4:`SUMX`,5:`TOPN`},"Box 2":{1:`CALCULATE`,2:`CONCATENATEX`,3:`SUM`,4:`SUMX`,5:`TOPN`},"Box 3":{1:`CALCULATE`,2:`CONCATENATEX`,3:`SUM`,4:`SUMX`,5:`TOPN`},"Box 4":{1:`[TransactionID],`,2:`[Amount],`,3:`[ItemsOrdered],`,4:`[TransactionDate],`}}},answer:{"Box 1":`1`,"Box 2":`3`,"Box 3":`5`,"Box 4":`4`},alert:``,explanation:`La medida (measure) completada es:

Revenue Last 50 Transactions =
CALCULATE (
    SUM ( Transactions[Amount] ),
    TOPN ( 50, Transactions, Transactions[TransactionDate], DESC )
)

TOPN devuelve las 50 filas de Transactions con el TransactionDate más reciente (DESC). CALCULATE usa esa tabla como filtro, y SUM(Transactions[Amount]) suma los importes de esas 50 transacciones. Como TOPN se evalúa en el contexto de filtro (filter context) actual, el resultado se calcula por afiliado en el objeto visual (visual).`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – TOPN function (DAX) (https://learn.microsoft.com/en-us/dax/topn-function-dax)`},26:{question:`Tiene datos de ventas en un esquema en estrella (star schema) que contiene cuatro tablas denominadas Sales, Customer, Date y Product. La tabla Sales contiene las fechas de compra y de envío. La mayoría de las veces usará la fecha de compra para analizar los datos, pero analizará los datos por ambas fechas de forma independiente y conjunta.

Debe diseñar un conjunto de datos (dataset) importado para permitir el análisis. La solución debe minimizar el tamaño del modelo y el número de consultas al origen de datos (data source). ¿Qué diseño de modelado de datos debe usar?`,options:{type:`single`,answers:{A:`Usar la funcionalidad Auto Date/Time de Microsoft Power BI y NO importar la tabla Date.`,B:`Duplicar la consulta Date en Power Query y usar relaciones activas entre ambas tablas Date.`,C:`En la tabla Date, usar una consulta de referencia en Power Query y crear relaciones activas entre Sales y ambas tablas Date en la vista de modelado.`,D:`Crear una relación activa entre Sales y Date para la fecha de compra y una relación inactiva (inactive relationship) para la fecha de envío.`}},answer:`D`,alert:``,explanation:`Date es una dimensión realizadora de roles (role-playing dimension). Mantener una única tabla Date con una relación activa en la fecha de compra (el análisis más habitual) y una relación inactiva (inactive relationship) en la fecha de envío mantiene pequeño el modelo y requiere una sola consulta Date al origen.

Las medidas (measures) que necesitan la fecha de envío activan la relación inactiva con USERELATIONSHIP, por ejemplo:

Sales by Ship Date =
CALCULATE (
    [Total Sales],
    USERELATIONSHIP ( Sales[ShipDate], 'Date'[Date] )
)`,incorrects_explanation:`• A: Auto date/time crea una tabla de fechas (date table) oculta para cada columna de fecha, lo que aumenta el tamaño del modelo, y no se recomienda cuando un esquema en estrella (star schema) ya tiene una tabla Date.
• B: Una consulta duplicada carga una segunda tabla Date y ejecuta una consulta adicional en el origen, lo que aumenta el tamaño del modelo.
• C: Una consulta de referencia también carga una segunda tabla Date física en el modelo y se evalúa por separado durante la actualización (refresh), lo que aumenta el tamaño y las consultas.`,referencies:`Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive)
Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/en-us/dax/userelationship-function-dax)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},27:{question:`Está desarrollando un informe de ventas que tendrá varias páginas. Cada página responderá a una pregunta empresarial distinta. Tiene previsto incluir una página de menú que mostrará todas las preguntas empresariales.

Debe asegurarse de que los usuarios puedan hacer clic en cada pregunta empresarial y ser dirigidos a la página donde se responde la pregunta. La solución debe garantizar que la página de menú funcione cuando se implemente en cualquier área de trabajo (workspace). ¿Qué debe incluir en la página de menú?`,options:{type:`single`,answers:{A:`Crear un cuadro de texto para cada pregunta empresarial e insertar un vínculo.`,B:`Crear un botón para cada pregunta empresarial y establecer el tipo de acción en Bookmark.`,C:`Crear un objeto visual (visual) de Power Apps que contenga una lista desplegable. La lista desplegable contendrá las preguntas empresariales.`}},answer:`B`,alert:``,explanation:`Los marcadores (bookmarks) se almacenan dentro de la definición del informe, por lo que un botón cuya acción es un marcador que muestra la página de destino sigue funcionando en cualquier área de trabajo (workspace) en la que se implemente el informe. (Un botón con la acción Page navigation también funcionaría, pero no se ofrece).`,incorrects_explanation:`• A: Un hipervínculo a una página del informe contiene los identificadores del área de trabajo (workspace) y del informe, por lo que deja de funcionar cuando el informe se implementa en otra área de trabajo.
• C: Un objeto visual (visual) de Power Apps agrega una dependencia externa innecesaria y no puede simplemente navegar entre páginas del informe.`,referencies:`Microsoft Learn – Create buttons in Power BI reports (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-buttons)
Microsoft Learn – Create report bookmarks in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-bookmarks)`},28:{question:`Tiene un gráfico de líneas (line chart) que muestra el número de empleados de un departamento a lo largo del tiempo. Debe ver los costes salariales totales de los empleados al mantener el puntero sobre un punto de datos. ¿Cuál es una forma posible de lograr este objetivo?`,options:{type:`single`,answers:{A:`Agregar el salario a la información sobre herramientas (tooltip).`,B:`Agregar el salario a los filtros del objeto visual (visual).`,C:`Agregar el salario a los campos de obtención de detalles (drillthrough).`}},answer:`A`,alert:``,explanation:`Los campos agregados al área Tooltips de un objeto visual (visual) se muestran, agregados para el punto de datos señalado, cuando el usuario mantiene el puntero sobre él. Agregar el salario (sumado) a la información sobre herramientas (tooltip) muestra el coste salarial total de cada punto del gráfico de líneas (line chart).`,incorrects_explanation:`• B: Los filtros del objeto visual (visual) restringen los datos que se muestran en él; no agregan información al mantener el puntero.
• C: La obtención de detalles (drillthrough) navega a otra página mediante clic con el botón derecho; no muestra valores al mantener el puntero.`,referencies:`Microsoft Learn – Customize tooltips in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-custom-tooltips)`},29:{question:`Tiene un informe que contiene un gráfico de barras (bar chart) y un gráfico de columnas (column chart). El gráfico de barras muestra el recuento de clientes por segmento de clientes. El gráfico de columnas muestra las ventas por mes.

Debe asegurarse de que, cuando se seleccione un segmento en el gráfico de barras, vea qué parte de las ventas totales del mes corresponde al segmento de clientes. ¿Cómo deben establecerse las interacciones de objetos visuales (visuals) en el gráfico de columnas cuando se selecciona el gráfico de barras?`,options:{type:`single`,answers:{A:`sin efecto`,B:`resaltar`,C:`filtrar`}},answer:`B`,alert:``,explanation:`Resaltar mantiene visibles (atenuadas) las columnas mensuales completas y resalta la parte que corresponde al segmento seleccionado, por lo que se ve la proporción del segmento en las ventas totales de cada mes.`,incorrects_explanation:`• A: Sin efecto deja el gráfico de columnas (column chart) sin cambios, por lo que no se muestra la parte del segmento.
• C: Filtrar muestra solo las ventas del segmento seleccionado y quita los totales mensuales, por lo que no se puede ver la proporción.`,referencies:`Microsoft Learn – Change how visuals interact in a Power BI report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-visual-interactions)`},30:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Tiene varios informes y paneles (dashboards) en un área de trabajo (workspace). Debe conceder a todos los usuarios de la organización acceso de lectura a un panel (dashboard) y a varios informes.

Solución: Crea un grupo de Azure Active Directory (Microsoft Entra ID) que contiene a todos los usuarios. Comparte cada informe y panel con el grupo.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`Sí. En el servicio Power BI puede compartir informes y paneles (dashboards) individuales directamente con usuarios y con grupos (grupos de seguridad (security groups), grupos de seguridad habilitados para correo, grupos de distribución y grupos de Microsoft 365). Compartir cada elemento con un grupo de Microsoft Entra ID que contiene a todos los usuarios proporciona a cada miembro acceso de lectura a esos elementos.

Publicar una aplicación (app) para toda la organización suele ser la forma recomendada de distribuir contenido de manera amplia, pero el uso compartido directo es un método admitido que cumple el objetivo indicado (suponiendo que los usuarios tengan las licencias adecuadas o que el área de trabajo (workspace) esté en una capacidad (capacity) Premium/Fabric).`,incorrects_explanation:`• B: Compartir informes y paneles (dashboards) con grupos de Microsoft Entra ID es una forma estándar y admitida de conceder acceso de lectura, por lo que la solución funciona.`,referencies:`Microsoft Learn – Share Power BI reports and dashboards with coworkers and others (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-share-dashboards)
Microsoft Learn – Ways to share your work in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-how-to-collaborate-distribute-dashboards-reports)`},31:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Tiene varios informes y paneles (dashboards) en un área de trabajo (workspace). Debe conceder a todos los usuarios de la organización acceso de lectura a un panel (dashboard) y a varios informes.

Solución: Asigna a todos los usuarios el rol Viewer en el área de trabajo.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`Sí. El rol de área de trabajo (workspace) Viewer concede acceso de solo lectura al contenido del área de trabajo: los usuarios pueden ver informes y paneles (dashboards) e interactuar con ellos, pero no pueden crear, editar ni eliminar contenido.

Por lo tanto, asignar a todos los usuarios (normalmente a través de un grupo) el rol Viewer les proporciona acceso de lectura al panel (dashboard) y a los informes, sin conceder permisos de edición.`,incorrects_explanation:`• B: El rol Viewer está diseñado exactamente para el acceso de solo lectura al contenido del área de trabajo (workspace), por lo que la solución cumple el objetivo.`,referencies:`Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)
Microsoft Learn – Give users access to workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-give-access-new-workspaces)`},32:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Tiene varios informes y paneles (dashboards) en un área de trabajo (workspace). Debe conceder a todos los usuarios de la organización acceso de lectura a un panel (dashboard) y a varios informes.

Solución: Habilita Included in app para todos los recursos.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`No. La opción Included in app solo marca qué elementos del área de trabajo (workspace) formarán parte de la aplicación (app). Por sí sola no concede acceso a nadie.

Para dar acceso de lectura a toda la organización mediante una aplicación, también debe configurar la audiencia de la aplicación (por ejemplo, Entire organization) y, a continuación, publicar o actualizar la aplicación.`,incorrects_explanation:`• A: Marcar elementos como incluidos en la aplicación (app) no publica la aplicación ni asigna permisos; no se concede acceso hasta que la aplicación se publica para una audiencia.`,referencies:`Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps)`},33:{question:`Está revisando una consulta que produce 10,000 filas en Power Query Editor.

Debe identificar si una columna contiene solo valores únicos.

¿Qué dos opciones de Data Preview puede usar? Cada respuesta correcta presenta una solución completa.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Column profile`,B:`Column distribution`,C:`Show whitespace`,D:`Column quality`,E:`Monospace`}},answer:[`A`,`B`],alert:``,explanation:`Column distribution muestra, debajo de cada encabezado de columna, el número de valores distintos y únicos. Column profile abre un panel con estadísticas detalladas de la columna, incluidos los recuentos Distinct y Unique. Una columna contiene solo valores únicos cuando el recuento de valores únicos (o distintos) es igual al recuento de filas.

Ambas características pueden cambiarse para que, en lugar de generar perfiles de las primeras 1,000 filas, los generen de todo el conjunto de datos (opción de la barra de estado), de modo que se puedan evaluar las 10,000 filas.`,incorrects_explanation:`• C: Show whitespace solo hace visibles los espacios en blanco y los caracteres de avance de línea; no proporciona estadísticas.
• D: Column quality solo muestra los porcentajes de valores Valid, Error y Empty, no los recuentos de valores distintos/únicos.
• E: Monospace solo cambia la fuente de la vista previa.`,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},34:{question:`Tiene un conjunto de datos de Power BI (Power BI dataset) que contiene una tabla denominada Temperature Readings. Temperature Readings contiene las columnas que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-34.png

La tabla tiene 12 millones de filas. Todas las columnas son necesarias para el análisis.

Debe optimizar el conjunto de datos para reducir el tamaño del modelo. La solución no debe afectar a la precisión de los datos.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Dividir la columna DateTime en columnas de fecha y hora independientes.`,B:`Deshabilitar la carga de Power Query.`,C:`Redondear la columna Longitude a dos decimales.`,D:`Cambiar el tipo de datos de la columna TempCelsius a Integer.`}},answer:`A`,alert:``,explanation:`Una columna DateTime con valores a nivel de segundo en 12 millones de filas tiene una cardinalidad muy alta, que se comprime mal en VertiPaq. Dividirla en una columna Date y una columna Time reemplaza una columna de cardinalidad alta por dos columnas de cardinalidad mucho menor (como máximo 366 fechas al año y 86,400 segundos al día), que se comprimen mucho mejor.

No se pierde información, porque el valor original se puede reconstruir a partir de las dos columnas, por lo que se conserva la precisión.`,incorrects_explanation:`• B: Deshabilitar la carga de la consulta quita la tabla del modelo, pero todas las columnas son necesarias para el análisis.
• C: Redondear Longitude reduce la precisión, lo que no está permitido.
• D: TempCelsius contiene valores decimales (p. ej., 12.5); convertirla a Integer pierde precisión.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},35:{question:`Tiene un inquilino de Power BI (Power BI tenant) que hospeda los conjuntos de datos (datasets) que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-35-1.png

Tiene los siguientes requisitos:

• Se debe impedir la exportación de informes que contengan información de identificación personal (PII).
• Los datos usados para decisiones financieras deben revisarse y aprobarse antes de su uso.

Para cada una de las siguientes afirmaciones, seleccione Sí si la afirmación es verdadera. De lo contrario, seleccione No.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`other`,image:`image/PL-300/PL-300-options-35-2.png`,answers:{1:`El conjunto de datos (dataset) Sales requiere una etiqueta de confidencialidad (sensitivity label).`,2:`El conjunto de datos (dataset) Operations requiere una etiqueta de confidencialidad (sensitivity label) y debe estar certificado.`,3:`El conjunto de datos (dataset) Finance requiere una etiqueta de confidencialidad (sensitivity label) y debe estar certificado.`}},answer:{1:!0,2:!1,3:!1},alert:`Pregunta abierta a interpretación: la tercera afirmación depende de considerar que solo los datos con PII requieren una etiqueta de confidencialidad (sensitivity label). Se mantiene Sí/No/No, que es la lectura más literal de los requisitos.`,explanation:`Sales – Sí: contiene datos salariales de los empleados, que son PII. Una etiqueta de confidencialidad (sensitivity label) (con protección que bloquea la exportación) es la forma de impedir la exportación de informes que contengan PII.

Operations – No: los datos de sensores ambientales no son PII y no se usan para decisiones financieras, por lo que no necesita ni etiqueta ni certificación.

Finance – No: los datos se usan para la planificación presupuestaria y los informes para el consejo, por lo que debe estar certificado (revisado y aprobado). Sin embargo, los datos de transacciones financieras no son PII, por lo que, según los requisitos indicados, no requiere una etiqueta de confidencialidad. Como la afirmación exige ambas cosas, es falsa.`,incorrects_explanation:``,referencies:`Microsoft Learn – Sensitivity labels in Power BI (https://learn.microsoft.com/en-us/power-bi/enterprise/service-security-sensitivity-label-overview)
Microsoft Learn – Endorse your content (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-endorse-content)`},36:{question:`Tiene un informe de Power BI que usa un conjunto de datos (dataset) basado en una conexión dinámica (live connection) de Azure Analysis Services.

Debe asegurarse de que los usuarios puedan usar Q&A desde el servicio Power BI para el conjunto de datos.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Desde el servicio Power BI, agregar una puerta de enlace (gateway) empresarial al conjunto de datos (dataset).`,B:`Desde Power BI Desktop, agregar sinónimos (synonyms) y preguntas sugeridas.`,C:`Desde Power BI Desktop, agregar un objeto visual (visual) de Q&A al informe.`,D:`Desde el servicio Power BI, seleccionar Turn on Q&A for this dataset.`}},answer:`D`,alert:``,explanation:`Para los conjuntos de datos (datasets) que usan una conexión dinámica (live connection) a Analysis Services, Q&A no está habilitado de forma predeterminada. En el servicio Power BI, abra la configuración del conjunto de datos (modelo semántico (semantic model)), expanda Q&A y active Turn on Q&A for this dataset. A continuación, Power BI crea un índice de los metadatos del modelo que usa el motor de Q&A.`,incorrects_explanation:`• A: Azure Analysis Services es un servicio en la nube y no requiere una puerta de enlace (gateway); una puerta de enlace no habilita Q&A.
• B: Los sinónimos (synonyms) y las preguntas sugeridas mejoran los resultados de Q&A, pero no habilitan Q&A para el conjunto de datos (dataset) de conexión dinámica (live connection).
• C: Un objeto visual (visual) de Q&A solo funciona una vez que Q&A está disponible para el conjunto de datos subyacente.`,referencies:`Microsoft Learn – Enable Q&A for live connections in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/service-q-and-a-direct-query)`},37:{question:`En el servicio Power BI, crea un área de trabajo (workspace) de aplicación (app) que contiene varios paneles (dashboards).

Debe proporcionar a un usuario denominado user1@contoso.com la capacidad de editar y publicar paneles.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Modificar los miembros del área de trabajo (workspace) de aplicación (app).`,B:`Configurar la seguridad del conjunto de datos (dataset) que usa la aplicación (app).`,C:`Compartir el panel (dashboard) y, a continuación, modificar la configuración Access del panel.`,D:`Desde el área de trabajo (workspace) de aplicación (app), hacer clic en Update app y, a continuación, configurar las opciones de Access.`}},answer:`A`,alert:``,explanation:`La capacidad de crear, editar y publicar contenido en un área de trabajo (workspace) proviene del rol del área de trabajo. Agregue user1@contoso.com al área de trabajo con al menos el rol Contributor (Member si el usuario también debe publicar/actualizar la aplicación (app)).`,incorrects_explanation:`• B: La seguridad del conjunto de datos (dataset, RLS) restringe qué datos ven los usuarios; no concede permisos de edición.
• C: El uso compartido solo concede acceso de lectura; el permiso de edición no está disponible al compartir paneles.
• D: La configuración de acceso de la aplicación (app) controla quién puede ver la aplicación publicada, no quién puede editar el contenido del área de trabajo (workspace).`,referencies:`Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},38:{question:`Su organización tiene un equipo de usuarios avanzados que recientemente crearon 20 paneles (dashboards) de Power BI. Los usuarios avanzados comparten los paneles con otros usuarios de la organización.

Cuando los usuarios intentan acceder a los paneles, reciben el mensaje de error que se muestra en la ilustración. (Haga clic en la pestaña Exhibit).

image/PL-300/PL-300-options-38.png

Debe asegurarse de que todos los usuarios puedan acceder a los paneles.

¿Qué debe hacer primero?`,options:{type:`single`,answers:{A:`Desde el centro de administración de Microsoft Office 365, agregar la suscripción (subscription) de Power BI (free) y, a continuación, asignar una licencia a cada usuario.`,B:`Desde el portal de administración de Power BI, modificar Privacy Settings.`,C:`Desde las propiedades de cada panel (dashboard), modificar la configuración de Share dashboard.`,D:`Indicar a cada usuario que instale Microsoft Office 2016.`}},answer:`A`,alert:`Se mantiene la respuesta A, pero la explicación original describía un error de licencia Pro que no coincide con la ilustración: el mensaje real indica que el departamento de TI ha desactivado el registro de autoservicio en Power BI, por lo que un administrador debe asignar las licencias desde el centro de administración de Microsoft 365.`,explanation:`La ilustración indica "We can't finish signing you up. Your IT department has turned off signup for Microsoft Power BI." Los usuarios no tienen una licencia de Power BI y el registro de autoservicio está deshabilitado en el inquilino (tenant), por lo que no pueden obtener una por sí mismos.

El primer paso es que un administrador agregue la suscripción de Power BI (Power BI subscription) en el centro de administración de Microsoft 365 y asigne una licencia a cada usuario. (Además, para ver contenido compartido desde un área de trabajo (workspace) que no está en una capacidad (capacity) Premium/Fabric, los destinatarios necesitan una licencia Pro o PPU).`,incorrects_explanation:`• B: La configuración de privacidad no controla el registro ni las licencias de los usuarios.
• C: Los paneles (dashboards) ya están compartidos; el problema es que los usuarios no pueden registrarse en Power BI.
• D: Power BI es un servicio web; instalar Office no tiene nada que ver con el registro ni las licencias de Power BI.`,referencies:`Microsoft Learn – Purchase and assign Power BI licenses (https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-purchasing-power-bi-pro)
Microsoft Learn – Enable or disable self-service sign-up and purchasing (https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-disable-self-service)`},39:{question:`Tiene un libro de Microsoft Excel que contiene dos tablas. Desde Power BI, crea un panel (dashboard) que muestra datos de las tablas. Actualiza las tablas todos los días.

Debe asegurarse de que las visualizaciones del panel se actualicen diariamente.

¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-39.png`,answers:{1:`Para cada conjunto de datos (dataset), modificar la configuración Schedule Refresh.`,2:`Descargar e instalar una puerta de enlace de datos local (on-premises data gateway) (personal).`,3:`Para cada conjunto de datos (dataset), modificar la configuración Gateway Connection.`,4:`Agregar suscripciones (subscriptions) a los informes.`,5:`Descargar e instalar Power BI Desktop.`}},answer:[`2`,`3`,`1`],alert:``,explanation:`El libro es un archivo local, por lo que el servicio Power BI necesita una puerta de enlace (gateway) para acceder a él. Una puerta de enlace de datos local (on-premises data gateway) en modo personal es suficiente porque solo el propietario del conjunto de datos (dataset) necesita actualizar los datos.

Después de instalar la puerta de enlace e iniciar sesión en ella, configure las opciones de Gateway connection de cada conjunto de datos para que la use y, a continuación, configure Scheduled refresh para que se ejecute diariamente.

Agregar suscripciones (subscriptions) solo envía instantáneas por correo electrónico y no actualiza los datos; Power BI Desktop no es necesario para actualizar un conjunto de datos en el servicio.`,incorrects_explanation:``,referencies:`Microsoft Learn – Use personal gateways in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-personal-mode)
Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh)`},40:{question:`Inserta un informe de Power BI en una página de Microsoft SharePoint Online. Un usuario denominado User1 puede acceder a la página de SharePoint Online, pero el elemento web de Power BI muestra el siguiente mensaje de error: "This content isn't available." User1 no puede ver el informe.

Comprueba que puede acceder a la página de SharePoint Online y que el informe de Power BI se muestra según lo esperado.

Debe asegurarse de que User1 pueda ver el informe desde SharePoint Online.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Publicar el área de trabajo (workspace) de aplicación (app).`,B:`Editar la configuración del elemento web de Power BI.`,C:`Modificar los miembros del área de trabajo (workspace) de aplicación (app).`,D:`Compartir los paneles (dashboards) del área de trabajo (workspace) de aplicación (app).`}},answer:`C`,alert:``,explanation:`El elemento web de informe de Power BI no concede acceso al informe: los permisos de SharePoint y los permisos de Power BI son independientes. Como el informe se representa en su caso, el elemento web está configurado correctamente; User1 simplemente carece de permiso sobre el informe de Power BI.

Agregar User1 al área de trabajo (workspace) (por ejemplo, con el rol Viewer) proporciona a User1 acceso al informe, por lo que el informe insertado puede representarse. User1 también necesita una licencia adecuada, a menos que el área de trabajo esté en una capacidad (capacity) Premium/Fabric.`,incorrects_explanation:`• A: Publicar una aplicación (app) no concede acceso a User1 a menos que User1 esté en la audiencia de la aplicación, y el elemento web muestra el informe del área de trabajo (workspace).
• B: La configuración del elemento web solo define qué informe y qué página se muestran, no quién puede verlos; ya funciona en su caso.
• D: El elemento insertado es un informe, no un panel (dashboard); compartir paneles (dashboards) no resuelve directamente el permiso del informe.`,referencies:`Microsoft Learn – Embed a report web part in SharePoint Online (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-embed-report-spo)
Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},41:{question:`Tiene previsto crear un panel (dashboard) en el servicio Power BI que recupere datos de una base de datos de Microsoft SQL Server. El panel se compartirá entre los usuarios de su organización.

Debe asegurarse de que los usuarios vean los datos actuales cuando vean el panel.

¿Cómo debe configurar la conexión al origen de datos (data source)?`,options:{type:`single`,answers:{A:`Implementar una puerta de enlace de datos local (on-premises data gateway) (modo personal). Importar los datos mediante el modo de Data Connectivity Import.`,B:`Implementar una puerta de enlace de datos local (on-premises data gateway). Importar los datos mediante el modo de Data Connectivity Import.`,C:`Implementar una puerta de enlace de datos local (on-premises data gateway). Importar los datos mediante el modo de Data Connectivity DirectQuery.`,D:`Implementar una puerta de enlace de datos local (on-premises data gateway) (modo personal). Importar los datos mediante el modo de Data Connectivity DirectQuery.`}},answer:`C`,alert:``,explanation:`DirectQuery envía consultas a SQL Server cuando los usuarios ven el contenido o interactúan con él, por lo que siempre ven los datos actuales. El modo Import solo muestra los datos a fecha de la última actualización (refresh).

DirectQuery a un origen local requiere la puerta de enlace de datos local (on-premises data gateway) en modo estándar. La puerta de enlace en modo personal solo admite escenarios de Import (actualización) y no se puede usar para DirectQuery ni compartir entre varios usuarios.`,incorrects_explanation:`• A: El modo personal no se puede compartir y el modo Import no proporciona datos actuales.
• B: El modo Import solo muestra los datos a fecha de la última actualización programada (scheduled refresh).
• D: La puerta de enlace (gateway) en modo personal no admite DirectQuery.`,referencies:`Microsoft Learn – What is an on-premises data gateway? (https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem)
Microsoft Learn – Use DirectQuery in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-use-directquery)`},42:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Tiene un libro de Microsoft Excel guardado en Microsoft SharePoint Online. El libro contiene varias hojas de Power View.

Debe volver a crear las hojas de Power View como informes en el servicio Power BI.

Solución: Desde el servicio Power BI, obtiene los datos de SharePoint Online y, a continuación, hace clic en Connect.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`No. Connect lleva el libro a Power BI tal como aparece en Excel Online; no crea un conjunto de datos (dataset) ni vuelve a crear las hojas de Power View como informes de Power BI.

Para volver a crear las hojas de Power View como informes de Power BI, debe usar Import (Import Excel data into Power BI), que crea un conjunto de datos a partir del modelo de datos y convierte las hojas de Power View en informes.`,incorrects_explanation:`• A: Connect solo muestra el libro original en Power BI; no convierte las hojas de Power View en informes nativos.`,referencies:`Microsoft Learn – Get data from Excel workbook files (https://learn.microsoft.com/en-us/power-bi/connect-data/service-excel-workbook-files)`},43:{question:`Tiene un informe en Power BI Desktop como se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-43-1.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-43-2.png`,answers:{"El objetivo se establece mediante [opción].":{1:`una medida (measure) calculada`,2:`una fórmula DAX`,3:`la configuración de Format`},"Para configurar la visualización de modo que muestre siempre TotalPrice para el Territory Canada, debe agregar la columna Territory a [opción].":{1:`el campo Tooltips`,2:`el campo Values`,3:`el campo Visual level filters`}}},answer:{"El objetivo se establece mediante [opción].":`3`,"Para configurar la visualización de modo que muestre siempre TotalPrice para el Territory Canada, debe agregar la columna Territory a [opción].":`3`},alert:``,explanation:`El medidor (gauge) muestra un objetivo de 90.00M, pero el campo Target value del panel Visualizations está vacío. Por lo tanto, el objetivo se especificó como un valor estático en la configuración de Format (Gauge axis > Target), no mediante una medida (measure) ni una fórmula DAX.

Para que este único objeto visual (visual) muestre siempre TotalPrice para Canada, agregue Territory como filtro de nivel de objeto visual y seleccione Canada. Los campos Tooltips y Values no filtran el objeto visual.`,incorrects_explanation:``,referencies:`Microsoft Learn – Radial gauge charts in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-radial-gauge-charts)
Microsoft Learn – Add a filter to a report in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter)`},44:{question:`Está creando informes en Power BI Desktop. El modelo tiene las siguientes tablas.

image/PL-300/PL-300-options-44-1.png

Hay una relación entre las tablas.

Tiene previsto publicar en el servicio Power BI un informe que muestre Order_amount por Order_date por Full_name.

Debe asegurarse de que solo aparezcan en Report View las columnas necesarias para el informe. La solución debe minimizar el tamaño del conjunto de datos (dataset) que se publica.

¿Cómo debe configurar las columnas en Power BI Desktop? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-44-2.png`,answers:{Customer_ID:{1:`Desde Query Editor, seleccionar la columna y hacer clic en Remove Columns.`,2:`Desde Query Editor, seleccionar la columna y hacer clic en Remove Duplicates.`,3:`Desde Query Editor, seleccionar la columna y hacer clic en Remove Other Columns.`,4:`Desde el modelo, seleccionar la columna y hacer clic en Hide.`},Customer_Photo:{1:`Desde Query Editor, seleccionar la columna y hacer clic en Remove.`,2:`Desde Query Editor, seleccionar la columna y hacer clic en Remove Duplicates.`,3:`Desde Query Editor, seleccionar la columna y hacer clic en Remove Other Columns.`,4:`Desde el modelo, seleccionar la columna y hacer clic en Hide.`}}},answer:{Customer_ID:`4`,Customer_Photo:`1`},alert:``,explanation:`Customer_ID es necesaria para la relación entre Order y Customer (para mostrar Order_amount por Full_name), por lo que no se puede quitar. No se necesita en los objetos visuales (visuals), así que ocúltela en el modelo para que no aparezca en Report View.

Customer_Photo no se necesita en absoluto y es una columna Binary. Quitarla en Power Query Editor evita que se cargue, lo que reduce el tamaño del conjunto de datos (dataset). Ocultarla mantendría los datos en el modelo.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Hide fields and tables (Model view) in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-modeling-view)`},45:{question:`Tiene un informe que contiene un gráfico de anillos (donut chart) y un gráfico de columnas agrupadas (clustered column chart). Las interacciones entre los objetos visuales (visuals) usan la configuración predeterminada.

Debe modificar el informe para que, al seleccionar una columna en el gráfico de columnas, el gráfico de anillos se vuelva a dibujar con los datos de la columna seleccionada.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Seleccionar el gráfico de columnas (column chart) y establecer la interacción del gráfico de anillos (donut chart) en None.`,B:`Seleccionar el gráfico de columnas (column chart) y establecer la interacción del gráfico de anillos (donut chart) en Filter.`,C:`Seleccionar el gráfico de anillos (donut chart) y establecer la interacción del gráfico de columnas (column chart) en Filter.`,D:`Seleccionar el gráfico de anillos (donut chart) y establecer la interacción del gráfico de columnas (column chart) en None.`}},answer:`B`,alert:``,explanation:`Las interacciones se configuran desde el objeto visual (visual) de origen: seleccione el gráfico de columnas (column chart), elija Format > Edit interactions y, a continuación, seleccione el icono Filter en el gráfico de anillos (donut chart).

La interacción predeterminada de un gráfico de anillos es el resaltado cruzado (cross-highlight), que atenúa la parte no seleccionada. Filter hace que el gráfico de anillos se vuelva a dibujar usando solo los datos de la columna seleccionada.`,incorrects_explanation:`• A: None impide que el gráfico de anillos (donut chart) reaccione a las selecciones del gráfico de columnas (column chart).
• C: Esto invierte el origen y el destino: las selecciones del gráfico de anillos filtrarían el gráfico de columnas.
• D: Objeto visual (visual) de origen incorrecto y tipo de interacción incorrecto.`,referencies:`Microsoft Learn – Change how visuals interact in a Power BI report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-visual-interactions)`},46:{question:`Tiene el panel de Power BI (Power BI dashboard) que se muestra en la ilustración Dashboard. (Haga clic en la pestaña Dashboard).

[Ilustración Dashboard no disponible en el origen.]

Debe asegurarse de que, cuando los usuarios vean el panel en un dispositivo móvil, el panel aparezca como se muestra en la ilustración Mobile. (Haga clic en la pestaña Mobile). [Ilustración Mobile no disponible en el origen.]

¿Qué debe hacer? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.

[Área de respuesta no disponible en el origen.]`,options:{type:`hotspot`,subtype:`table`,answers:{"Diseño que se va a editar":{1:`El diseño móvil (mobile layout) del panel (dashboard) (Edit > Mobile layout / vista de teléfono)`},"Cambio que se va a realizar":{1:`Cambiar el tamaño y la posición de los iconos (tiles) Total Sales y Total Quantity para que aparezcan uno al lado del otro en la parte superior`}}},answer:{"Diseño que se va a editar":`1`,"Cambio que se va a realizar":`1`},alert:`Las imágenes de la ilustración y del área de respuesta no se pudieron extraer del PDF; la respuesta se ha reconstruido a partir de la explicación original (editar el diseño móvil (mobile layout) del panel (dashboard) y cambiar el tamaño de los iconos (tiles) Total Sales y Total Quantity y moverlos).`,explanation:`Para cambiar el aspecto de un panel (dashboard) en los teléfonos, edite el diseño móvil (mobile layout) del panel en el servicio Power BI (Edit > Mobile layout). El diseño móvil es independiente del diseño web, por lo que los cambios que se realicen en él no afectan al panel en un explorador.

En el diseño móvil puede cambiar el tamaño de los iconos (tiles), reordenarlos y desanclarlos. Según la explicación original, la ilustración Mobile muestra los iconos Total Sales y Total Quantity uno al lado del otro en la parte superior, por lo que debe cambiar el tamaño de esos iconos y moverlos para que coincidan.`,incorrects_explanation:``,referencies:`Microsoft Learn – Optimize a dashboard for mobile phones (https://learn.microsoft.com/en-us/power-bi/create-reports/service-create-dashboard-mobile-phone)`},47:{question:`Un desarrollador de inteligencia empresarial (BI) crea un flujo de datos (dataflow) en Power BI que usa DirectQuery para acceder a tablas de un Microsoft SQL Server local. Enhanced Dataflows Compute Engine está activado para el flujo de datos.

Debe usar el flujo de datos en un informe. La solución debe cumplir los siguientes requisitos:

• Minimizar las operaciones de procesamiento en línea.
• Minimizar los tiempos de cálculo y de representación de los objetos visuales (visuals).
• Incluir datos del año actual, hasta el día anterior inclusive.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Crear una conexión de flujos de datos (dataflows) que tenga seleccionado el modo Import y programar una actualización (refresh) diaria.`,B:`Crear una conexión de flujos de datos (dataflows) que tenga seleccionado el modo DirectQuery.`,C:`Crear una conexión de flujos de datos (dataflows) que tenga seleccionado el modo DirectQuery y configurar una conexión de puerta de enlace (gateway) para el conjunto de datos (dataset).`,D:`Crear una conexión de flujos de datos (dataflows) que tenga seleccionado el modo Import y crear una solución de Microsoft Power Automate para actualizar los datos cada hora.`}},answer:`A`,alert:``,explanation:`El modo Import carga los datos del flujo de datos (dataflow) en el motor VertiPaq en memoria, por lo que los objetos visuales (visuals) se calculan y representan rápidamente y no se envían consultas al flujo de datos ni al origen durante la interacción con el informe, lo que minimiza el procesamiento en línea.

Como los datos solo deben estar actualizados hasta el día anterior, una actualización (refresh) diaria programada es suficiente.`,incorrects_explanation:`• B: DirectQuery envía una consulta por cada interacción con un objeto visual (visual), lo que aumenta el procesamiento en línea y los tiempos de representación.
• C: Sigue siendo DirectQuery; además, la puerta de enlace (gateway) la necesita el flujo de datos (dataflow) para acceder al origen local, no el conjunto de datos (dataset) que se conecta al flujo de datos.
• D: Las actualizaciones (refreshes) cada hora agregan procesamiento innecesario; los datos hasta el día anterior solo necesitan una actualización diaria.`,referencies:`Microsoft Learn – Use DirectQuery with dataflows (https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-directquery)
Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh)`},48:{question:`Tiene una tabla de Power BI denominada Customer que contiene un campo denominado Email Address.

Descubre que varios registros contienen la misma dirección de correo electrónico.

Debe crear una columna calculada (calculated column) para identificar qué registros tienen direcciones de correo electrónico duplicadas.

¿Cómo debe completar la expresión DAX para la columna calculada? Para responder, arrastre los valores adecuados a los destinos correctos. Cada valor puede usarse una vez, más de una vez o ninguna. Es posible que deba arrastrar la barra de división entre paneles o desplazarse para ver el contenido.

NOTA: Cada selección correcta vale un punto.

Count Email =
VAR Email = [Email Address]
RETURN
    [Target 1] (
        [Target 2] (Customer),
        [Target 3] (Customer),
        Customer[Email Address] = Email
    )`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-48.png`,answers:{1:`ALL`,2:`CALCULATE`,3:`COUNTROWS`,4:`EVALUATE`,5:`SUM`,6:`SUMX`}},answer:{"Target 1":`2`,"Target 2":`3`,"Target 3":`1`},alert:``,explanation:`La columna calculada (calculated column) completada es:

Count Email =
VAR Email = [Email Address]
RETURN
    CALCULATE(
        COUNTROWS(Customer),
        ALL(Customer),
        Customer[Email Address] = Email
    )

La variable almacena el correo electrónico de la fila actual. CALCULATE evalúa COUNTROWS(Customer) en un contexto de filtro (filter context) modificado: ALL(Customer) quita el filtro creado por la transición de contexto (context transition) a partir de la fila actual, y Customer[Email Address] = Email conserva solo las filas con el mismo correo electrónico. Un resultado mayor que 1 identifica una dirección de correo electrónico duplicada.`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – ALL function (DAX) (https://learn.microsoft.com/en-us/dax/all-function-dax)
Microsoft Learn – COUNTROWS function (DAX) (https://learn.microsoft.com/en-us/dax/countrows-function-dax)`},49:{question:`Tiene dos informes de Power BI denominados ReportA y ReportB, cada uno de los cuales usa una paleta de colores distinta.

Está creando un panel de Power BI (Power BI dashboard) que incluirá dos objetos visuales (visuals) de cada informe.

Debe usar un tema (theme) oscuro coherente para el panel. La solución debe conservar los colores originales de los informes.

¿Qué dos acciones debe realizar? Cada respuesta correcta presenta parte de la solución.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Cargar una instantánea.`,B:`Seleccionar el tema (theme) oscuro del panel (dashboard).`,C:`Activar el flujo de iconos (tiles).`,D:`Al anclar objetos visuales (visuals) al panel (dashboard), seleccionar Use destination theme.`,E:`En el explorador, establecer la preferencia de color en modo oscuro.`}},answer:[`B`,`D`],alert:`La redacción es algo ambigua ("conservar los colores originales de los informes"); se interpreta en el sentido de que los informes de origen no se modifican y solo los iconos (tiles) del panel (dashboard) adoptan el tema (theme) oscuro.`,explanation:`En primer lugar, aplique al panel (dashboard) el tema (theme) de panel integrado Dark. A continuación, al anclar cada objeto visual (visual), elija Use destination theme en el cuadro de diálogo Pin to dashboard para que el icono (tile) adopte el tema del panel.

Use destination theme solo cambia cómo se representa el icono en el panel; los informes de origen mantienen sus paletas de colores originales, lo que satisface el requisito de conservar los colores de los informes.`,incorrects_explanation:`• A: Una instantánea es una imagen estática y no aplica un tema (theme) coherente.
• C: El flujo de iconos (tiles) solo organiza los iconos en la esquina superior izquierda; no tiene nada que ver con los colores.
• E: Una preferencia de color del explorador no cambia el tema del panel (dashboard).`,referencies:`Microsoft Learn – Use dashboard themes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-themes)
Microsoft Learn – Pin a tile to a Power BI dashboard from a report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-pin-tile-from-report)`},50:{question:`Tiene un conjunto de datos (dataset) que contiene datos de ingresos del último año.

Debe usar la detección de anomalías en Power BI para mostrar anomalías en el conjunto de datos.

¿Qué debe configurar? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"Tipo de gráfico":{1:`Líneas`,2:`Circular`,3:`Gráfico de rectángulos (treemap)`},"Configuración del gráfico":{1:`Seleccionar la opción Show value as`,2:`Habilitar Cross-report drill-through`,3:`Rellenar el eje con un campo de fecha`}}},answer:{"Tipo de gráfico":`1`,"Configuración del gráfico":`3`},alert:``,explanation:`La detección de anomalías solo está disponible para gráficos de líneas (line charts) que tengan datos de serie temporal (un campo de fecha o de fecha y hora) en el eje X. Los gráficos circulares (pie charts) y los gráficos de rectángulos (treemaps) muestran proporciones y jerarquías (hierarchies), no tendencias a lo largo del tiempo.

Show value as y la obtención de detalles (drill-through) entre informes no están relacionados con la detección de anomalías.`,incorrects_explanation:``,referencies:`Microsoft Learn – Anomaly detection (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-anomaly-detection)`},51:{question:`Tiene un área de trabajo de Power BI (Power BI workspace) que contiene un informe de una sola página denominado Sales.

Debe agregar todos los objetos visuales (visuals) de Sales a un panel (dashboard). La solución debe garantizar que los objetos visuales adicionales que se agreguen a la página se agreguen automáticamente al panel.

¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-51.png`,answers:{1:`Anclar la página.`,2:`Abrir el informe Sales.`,3:`Abrir Power BI Desktop.`,4:`Anclar cada objeto visual (visual).`,5:`Abrir powerbi.com.`,6:`Crear un nuevo informe.`}},answer:[`5`,`2`,`1`],alert:``,explanation:`Los paneles (dashboards) solo existen en el servicio Power BI, por lo que debe empezar en powerbi.com, abrir el informe Sales y anclar toda la página del informe como un icono (tile) dinámico.

Una página dinámica anclada se mantiene sincronizada con la página del informe, por lo que los objetos visuales (visuals) que se agregan a la página posteriormente aparecen en el panel (dashboard) de forma automática. Anclar cada objeto visual individualmente no incluiría los objetos visuales futuros.`,incorrects_explanation:``,referencies:`Microsoft Learn – Pin a report page to a Power BI dashboard (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-pin-live-tile-from-report)`},52:{question:`Debe crear un objeto visual (visual) que permita la exploración ad hoc de datos como se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-52.png

¿Qué tipo de objeto visual debe usar?`,options:{type:`single`,answers:{A:`Q&A`,B:`árbol de descomposición (decomposition tree)`,C:`narración inteligente (smart narrative)`,D:`elementos influyentes clave (key influencers)`}},answer:`B`,alert:``,explanation:`La ilustración muestra un árbol de descomposición (decomposition tree): la medida (measure) Sales se desglosa por Product Category, luego por Supplier y luego por Customer Country. El árbol de descomposición agrega una medida y permite a los usuarios explorar en profundidad las dimensiones en cualquier orden, lo que lo hace ideal para la exploración ad hoc y el análisis de causa raíz.`,incorrects_explanation:`• A: Q&A genera objetos visuales (visuals) a partir de preguntas en lenguaje natural; no produce este árbol jerárquico.
• C: La narración inteligente (smart narrative) produce un resumen de texto de las conclusiones.
• D: Los elementos influyentes clave (key influencers) identifican los factores que impulsan una métrica; no descomponen una medida (measure) entre dimensiones.`,referencies:`Microsoft Learn – Create and view decomposition tree visuals in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-decomposition-tree)`},53:{question:`Está creando un informe de Power BI mediante Power BI Desktop.

Debe incluir un objeto visual (visual) que muestre tendencias y otra información útil automáticamente. El objeto visual debe actualizarse según las selecciones en otros objetos visuales.

¿Qué tipo de objeto visual debe usar?`,options:{type:`single`,answers:{A:`elementos influyentes clave (key influencers)`,B:`árbol de descomposición (decomposition tree)`,C:`Q&A`,D:`narración inteligente (smart narrative)`}},answer:`D`,alert:``,explanation:`El objeto visual (visual) de narración inteligente (smart narrative) genera automáticamente un resumen de texto de las principales tendencias y conclusiones del informe o del objeto visual. El resumen es dinámico: el texto generado se actualiza cuando los usuarios filtran de forma cruzada o seleccionan datos en otros objetos visuales.`,incorrects_explanation:`• A: Los elementos influyentes clave (key influencers) explican los factores que impulsan una métrica específica; no resumen las tendencias automáticamente.
• B: El árbol de descomposición (decomposition tree) sirve para la exploración en profundidad (drill-down) interactiva y el análisis de causa raíz, no para resúmenes automáticos.
• C: Q&A responde a preguntas en lenguaje natural escritas por los usuarios; no muestra tendencias automáticamente.`,referencies:`Microsoft Learn – Create smart narrative summaries (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-smart-narrative)`},54:{question:`Tiene un informe de Power BI que usa seguridad de nivel de fila (row-level security, RLS).

Debe transferir el mantenimiento de la pertenencia a RLS a un equipo de seguridad de red de Azure. La solución NO debe proporcionar al equipo de seguridad de red de Azure la capacidad de administrar informes, conjuntos de datos (datasets) ni paneles (dashboards).

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Agregar al equipo de seguridad de red de Azure como miembros del rol de RLS.`,B:`Indicar al equipo de seguridad de red de Azure que cree grupos de seguridad (security groups). Configurar RLS para usar los grupos.`,C:`Configurar instrucciones personalizadas para la característica Request access que indiquen a los usuarios que se pongan en contacto con el equipo de seguridad de red de Azure.`,D:`Conceder los permisos Read y Build de los conjuntos de datos de Power BI (Power BI datasets) al equipo de seguridad de red de Azure.`}},answer:`B`,alert:``,explanation:`Los roles de RLS del servicio Power BI pueden tener como miembros grupos de seguridad (security groups) de Microsoft Entra ID. Si el equipo de seguridad crea y posee los grupos de seguridad, y esos grupos se asignan a los roles de RLS, el equipo puede mantener la pertenencia a RLS administrando la pertenencia a los grupos en Microsoft Entra ID.

El equipo no necesita permisos en Power BI, por lo que no puede administrar informes, conjuntos de datos (datasets) ni paneles (dashboards).`,incorrects_explanation:`• A: Ser miembro de un rol de RLS solo filtra los datos que ve el equipo; no le permite mantener la pertenencia al rol.
• C: Las instrucciones de solicitud de acceso solo redirigen a los usuarios; alguien con permisos de Power BI tendría que seguir actualizando la pertenencia a RLS.
• D: Los permisos Read y Build permiten ver y crear contenido, pero no permiten administrar la pertenencia a RLS.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)`},55:{question:`Tiene un área de trabajo de Power BI (Power BI workspace) llamada BI Data que contiene un conjunto de datos (dataset) llamado BI Finance.

Tiene el permiso Build para el conjunto de datos BI Finance, pero NO tiene permisos para el área de trabajo.

Debe conectarse a BI Finance y crear un informe.

¿Qué acciones debe realizar? Cada respuesta correcta presenta una solución completa.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Desde el servicio Power BI, crear un flujo de datos (dataflow) hacia el conjunto de datos (dataset) mediante DirectQuery.`,B:`Desde Power BI Desktop, conectarse a un origen de datos (data source) de Dataverse.`,C:`Desde el servicio Power BI, crear un informe nuevo y seleccionar un conjunto de datos (dataset) publicado.`,D:`Desde Power BI Desktop, conectarse a un conjunto de datos (dataset) compartido.`}},answer:[`C`,`D`],alert:``,explanation:`El permiso Build le permite crear contenido nuevo sobre un conjunto de datos (dataset) compartido (modelo semántico (semantic model)) sin ningún rol del área de trabajo (workspace).

Puede crear un informe en el servicio Power BI eligiendo el conjunto de datos publicado, o conectarse desde Power BI Desktop al conjunto de datos compartido (Power BI semantic models / OneLake data hub), lo que crea una conexión dinámica (live connection) para elaborar el informe.`,incorrects_explanation:`• A: Los flujos de datos (dataflows) ingieren y transforman datos de los orígenes; no se puede crear un flujo de datos sobre un conjunto de datos de Power BI (Power BI dataset) para elaborar un informe.
• B: Dataverse es un origen de datos (data source) distinto, no el conjunto de datos de Power BI.`,referencies:`Microsoft Learn – Build permission for shared semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-build-permissions)
Microsoft Learn – Create reports based on semantic models from different workspaces (https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-discover-across-workspaces)`},56:{question:`Tiene un informe de Power BI llamado Report1 y un panel (dashboard) llamado Dashboard1. Report1 contiene un gráfico de líneas (line chart) llamado Sales by month.

Ancla el objeto visual (visual) Sales by month a Dashboard1.

En Report1, cambia el objeto visual Sales by month a un gráfico de barras (bar chart).

Debe asegurarse de que el gráfico de barras se muestre en Dashboard1.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Actualizar el conjunto de datos (dataset) usado por Report1 y Dashboard1.`,B:`Seleccionar Refresh visuals para Dashboard1.`,C:`Editar los detalles del icono (tile) del panel de Dashboard1.`,D:`Anclar el gráfico de barras (bar chart) Sales by month a Dashboard1.`}},answer:`D`,alert:``,explanation:`Un icono (tile) de objeto visual (visual) anclado conserva el tipo de objeto visual y el formato que tenía cuando se ancló. Sus datos se actualizan, pero los cambios en el objeto visual del informe (como cambiar un gráfico de líneas (line chart) a un gráfico de barras (bar chart)) no se propagan al icono. Para mostrar el gráfico de barras, vuelva a anclar el objeto visual actualizado al panel (dashboard).`,incorrects_explanation:`• A: Una actualización (refresh) del conjunto de datos (dataset) actualiza los datos, pero no el tipo de objeto visual (visual) del icono (tile).
• B: Actualizar los iconos del panel (dashboard) vuelve a consultar los datos, pero conserva el tipo de objeto visual anclado.
• C: Los detalles del icono solo cambian propiedades como el título, el subtítulo y el vínculo, no el tipo de objeto visual.`,referencies:`Microsoft Learn – Pin a tile to a Power BI dashboard from a report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-pin-tile-from-report)
Microsoft Learn – Introduction to dashboards for Power BI designers (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards)`},57:{question:`Tiene un informe de Power BI que contiene cinco páginas. Las páginas 1 a 4 están visibles y la página 5 está oculta.

Debe crear una solución que permita a los usuarios navegar rápidamente desde la primera página a todas las demás páginas visibles. La solución debe minimizar el esfuerzo de desarrollo y mantenimiento a medida que se agreguen páginas al informe.

¿Qué debe hacer primero?`,options:{type:`single`,answers:{A:`Agregar un botón en blanco a la página 1.`,B:`Agregar un botón de navegación de marcadores (bookmarks) a la página 1.`,C:`Crear un marcador (bookmark) para cada página.`,D:`Agregar un botón de navegación de páginas a la página 1.`}},answer:`D`,alert:``,explanation:`El navegador de páginas (Insert > Buttons > Navigator > Page navigator) crea automáticamente un botón para cada página visible. Las páginas ocultas se excluyen de forma predeterminada y el navegador se actualiza automáticamente cuando se agregan, cambian de nombre, reordenan u ocultan páginas, por lo que el esfuerzo de mantenimiento es mínimo.

Agregar el botón de navegación de páginas a la página 1 es el primer y único paso necesario.`,incorrects_explanation:`• A: Un botón en blanco debe configurarse manualmente para cada página, y se necesita un botón nuevo para cada página nueva.
• B: Un navegador de marcadores (bookmarks) requiere que los marcadores existan primero y debe mantenerse a medida que se agregan páginas.
• C: Los marcadores de cada página deben crearse y mantenerse manualmente; el navegador de páginas no necesita marcadores.`,referencies:`Microsoft Learn – Create page and bookmark navigators (https://learn.microsoft.com/en-us/power-bi/create-reports/button-navigators)`},58:{question:`Tiene un informe en Power BI Desktop. Agrega un objeto visual (visual) de elementos influyentes clave (key influencers) como se muestra en la ilustración. (Haga clic en la pestaña Exhibit.)

image/PL-300/PL-300-options-58-1.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-58-2.png`,answers:{"La identificación de factores adicionales que aumentan el abandono puede lograrse [opción].":{1:`activando Cross-report`,2:`agregando más campos a Explain by`,3:`agregando más campos a Expand by`,4:`moviendo campos de Explain by a Expand by`},"El abandono de empleados es [opción] veces mayor cuando los empleados hacen horas extra.":{1:`0.11`,2:`.2`,3:`1`,4:`3`}}},answer:{"La identificación de factores adicionales que aumentan el abandono puede lograrse [opción].":`2`,"El abandono de empleados es [opción] veces mayor cuando los empleados hacen horas extra.":`4`},alert:`La explicación original no correspondía a esta pregunta (hablaba de "Rating" y "Theme is Family") y no había respuesta. Según la ilustración, deben agregarse más campos a "Explain by", y el abandono es unas 3 veces mayor con horas extra (0.30 / 0.10); 0.2 es el aumento absoluto, no el factor multiplicador.`,explanation:`El objeto visual (visual) de elementos influyentes clave (key influencers) analiza el campo de Analyze (Attrition) usando los campos de Explain by como factores candidatos. Para encontrar factores adicionales que aumenten el abandono, agregue más campos a Explain by. Expand by solo cambia el nivel en el que se realiza el análisis de una medida (measure) o de un valor resumido, y Cross-report está relacionado con la obtención de detalles (drill-through).

El gráfico de columnas (column chart) muestra un abandono medio de aproximadamente 0.30 cuando OverTime es Yes, frente a aproximadamente 0.10 cuando OverTime es No (la línea de puntos). 0.30 / 0.10 ≈ 3, por lo que el abandono es unas tres veces mayor en los empleados que hacen horas extra. El valor 0.2 que se muestra en la burbuja es el aumento absoluto del abandono medio, no una proporción.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create key influencers visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-influencers)`},59:{question:`¿Cuál es el número mínimo de conjuntos de datos de Power BI (Power BI datasets) necesarios para dar soporte a los informes?`,options:{type:`single`,answers:{A:`un único conjunto de datos (dataset) importado`,B:`dos conjuntos de datos (datasets) importados`,C:`dos conjuntos de datos (datasets) de DirectQuery`,D:`un único conjunto de datos (dataset) de DirectQuery`}},answer:`A`,alert:``,explanation:`Todos los requisitos de informes de Litware (ventas por región, ventas y devoluciones semanales, ventas frente a objetivos, recuentos de transacciones, formato de los meses, filtrado por mes de venta y mes de envío) pueden cumplirse con un único modelo de esquema en estrella (star schema) bien diseñado. Un único conjunto de datos (dataset) importado (modelo semántico (semantic model)) puede compartirse entre todos los informes, lo que proporciona un modelo autoritativo único y fácil de mantener.

El modo Import es adecuado porque no hay ningún requisito de tiempo real, y usa el motor en memoria VertiPaq para obtener consultas rápidas. Requisitos como la seguridad de nivel de fila (row-level security) para los jefes de ventas y las fechas realizadoras de roles (mes de venta frente a mes de envío) se admiten dentro de un único modelo.`,incorrects_explanation:`• B: Dos conjuntos de datos (datasets) no son el mínimo; un único modelo puede dar soporte a todos los informes.
• C: Nada requiere datos en tiempo real ni DirectQuery, y dos conjuntos de datos no son el mínimo.
• D: DirectQuery es innecesario sin un requisito de tiempo real o de volumen de datos y suele ofrecer peor rendimiento que Import.`,referencies:`Microsoft Learn – Semantic model modes in the Power BI service (https://learn.microsoft.com/power-bi/connect-data/service-dataset-modes-understand)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/power-bi/guidance/star-schema)`},60:{question:`Está usando el objeto visual (visual) de elementos influyentes clave (key influencers) para identificar qué factores afectan a la cantidad de artículos vendidos en un pedido. Agrega los siguientes campos al campo Explain By:

• Customer Country
• Product Category
• Supplier Country
• Sales Employee
• Supplier Name
• Product Name
• Customer City

El objeto visual de elementos influyentes clave devuelve los resultados que se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-60.png

¿Qué puede identificar a partir del objeto visual?`,options:{type:`single`,answers:{A:`Los clientes de Austria piden 18.8 unidades más que la cantidad media por pedido.`,B:`Los clientes de Boise piden un 20.37 por ciento más que la cantidad media por pedido.`,C:`Product Category influye positivamente en la cantidad por pedido.`,D:`Los clientes de Cork piden cantidades inferiores a la media.`}},answer:`A`,alert:``,explanation:`El objeto visual (visual) analiza qué influye en que Quantity Per Order aumente. Para un objetivo numérico, la burbuja muestra el cambio absoluto en la media de la métrica cuando se aplica el elemento influyente, en comparación con todos los demás puntos de datos. El elemento influyente "Customer Country is Austria" muestra 18.8, lo que significa que los pedidos de Austria tienen, de media, 18.8 unidades más por pedido que el resto.`,incorrects_explanation:`• B: 20.37 para Boise es un aumento absoluto en unidades, no un porcentaje.
• C: Product Category no aparece como elemento influyente clave, por lo que no se puede extraer ninguna conclusión al respecto.
• D: En el gráfico de columnas (column chart), la cantidad media por pedido de Cork (aproximadamente 30) está por encima de la línea de la media (23.70), por lo que los clientes de Cork piden más, no menos, que la media.`,referencies:`Microsoft Learn – Create key influencers visualizations (https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-influencers)`},61:{question:`Debe crear un informe de Power BI. La primera página del informe debe contener las dos vistas siguientes:

• Sales By Postal Code
• Sales by Month

Ambas vistas deben mostrar una segmentación de datos (slicer) para seleccionar un valor de un campo llamado Chain. La vista Sales By Postal Code debe mostrar un objeto visual (visual) de mapa como el que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-61-1.png

La vista Sales By Month debe mostrar un objeto visual de gráfico de columnas (column chart) como el que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-61-2.png

Los usuarios deben poder cambiar entre las vistas mediante botones en la página del informe. El campo Chain seleccionado debe mantenerse al cambiar entre las vistas.

¿Cuál es el número mínimo de marcadores (bookmarks) necesarios y qué propiedad debe aplicar a cada marcador? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-61-3.png`,answers:{"Número mínimo de marcadores (bookmarks)":{1:`1`,2:`2`,3:`3`,4:`4`},Propiedad:{1:`Data`,2:`Display`,3:`Current page`}}},answer:{"Número mínimo de marcadores (bookmarks)":`2`,Propiedad:`2`},alert:``,explanation:`Se necesitan dos marcadores (bookmarks): uno que muestre el mapa (y oculte el gráfico de columnas (column chart)) y otro que muestre el gráfico de columnas (y oculte el mapa). Cada botón se vincula a un marcador.

Cada marcador debe aplicar solo la propiedad Display (visibilidad de los objetos visuales (visuals) en el panel Selection). La propiedad Data debe desactivarse para que el marcador no capture ni vuelva a aplicar los filtros y los estados de las segmentaciones de datos (slicers); de ese modo, la selección de Chain realizada por el usuario se conserva al cambiar entre las vistas. Current page es irrelevante porque ambas vistas están en la misma página.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create page and bookmark navigators / bookmarks in Power BI Desktop (https://learn.microsoft.com/power-bi/create-reports/desktop-bookmarks)`},62:{question:`Tiene un archivo de Microsoft Excel en un servidor de archivos. Crea un informe de Power BI e importa una tabla desde el archivo de Excel. Publica el informe.

Debe asegurarse de que los datos se actualicen cada cuatro horas. ¿Qué debe hacer primero?`,options:{type:`single`,answers:{A:`Cargar el archivo de Excel en un área de trabajo (workspace) de Power BI.`,B:`Crear una suscripción (subscription) al informe.`,C:`Implementar una puerta de enlace de datos local (on-premises data gateway).`,D:`Editar las credenciales del origen de datos (data source).`}},answer:`C`,alert:``,explanation:`El servicio Power BI no puede acceder directamente a un archivo de un servidor de archivos local. Debe instalarse una puerta de enlace de datos local (on-premises data gateway) y configurarse en ella el origen de datos (data source) del archivo antes de que pueda ejecutarse una actualización programada (scheduled refresh) (por ejemplo, cada cuatro horas). Por lo tanto, implementar la puerta de enlace es el primer paso.`,incorrects_explanation:`• A: Cargar una copia cambia el origen; no actualiza desde el archivo local existente.
• B: Las suscripciones (subscriptions) envían instantáneas del informe por correo electrónico; no actualizan los datos.
• D: Las credenciales de un origen local se configuran en el origen de datos (data source) de la puerta de enlace (gateway), una vez que la puerta de enlace existe.`,referencies:`Microsoft Learn – What is an on-premises data gateway? (https://learn.microsoft.com/data-integration/gateway/service-gateway-onprem)
Microsoft Learn – Data refresh in Power BI (https://learn.microsoft.com/power-bi/connect-data/refresh-data)`},63:{question:`Tiene un conjunto de datos (dataset) que se usa con poca frecuencia y se actualiza cada hora. Recibe una notificación de que la actualización (refresh) se deshabilitó por inactividad.

¿Qué dos acciones harán que se reanude la actualización programada (scheduled refresh)? Cada respuesta correcta presenta una solución completa.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Habilitar el almacenamiento en caché de consultas (query caching) para el conjunto de datos (dataset).`,B:`Importar el conjunto de datos (dataset) en Microsoft Excel.`,C:`Desde el servicio Power BI, abrir un panel (dashboard) que use el conjunto de datos (dataset).`,D:`Desde el servicio Power BI, abrir un informe que use el conjunto de datos (dataset).`,E:`Desde PowerShell, ejecutar el cmdlet Get-PowerBIReport.`}},answer:[`C`,`D`],alert:``,explanation:`En la capacidad (capacity) compartida, Power BI pausa la actualización programada (scheduled refresh) de un modelo semántico (semantic model) después de dos meses de inactividad. Un modelo se considera inactivo cuando ningún usuario ha visitado ningún panel (dashboard) ni informe basado en él. Para reanudar la programación, visite un informe o un panel basado en el modelo.`,incorrects_explanation:`• A: El almacenamiento en caché de consultas (query caching) es una configuración de rendimiento, no actividad de los usuarios en el modelo.
• B: La forma documentada de reanudar la programación es visitar un informe o un panel (dashboard) en el servicio.
• E: Get-PowerBIReport solo recupera metadatos de los informes; no es una visita a un informe.`,referencies:`Microsoft Learn – Data refresh in Power BI (https://learn.microsoft.com/power-bi/connect-data/refresh-data)
Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/power-bi/connect-data/refresh-scheduled-refresh)`},64:{question:`En Power BI Desktop, está creando un informe que contendrá tres páginas. Debe crear una página de información sobre herramientas (tooltip) personalizada y preparar la página para su uso.

¿Qué tres acciones debe realizar? Cada respuesta correcta presenta parte de la solución.`,options:{type:`multiple`,answers:{A:`Configurar filtros en el objeto visual (visual) de destino.`,B:`Para la página de destino, establecer Allow use as tooltip en On.`,C:`Agregar y configurar objetos visuales (visuals) en la página de información sobre herramientas (tooltip).`,D:`Para la página de información sobre herramientas (tooltip), establecer Allow use as tooltip en On.`,E:`Para la página de información sobre herramientas (tooltip), configurar filtros.`}},answer:[`C`,`D`,`E`],alert:``,explanation:`Para crear una página de información sobre herramientas (tooltip) del informe: cree una página, establezca Allow use as tooltip en On en la configuración Page information de la página, agregue y configure los objetos visuales (visuals) que se mostrarán en la información sobre herramientas y agregue al área Tooltips los campos por los que debe filtrarse la información sobre herramientas (los filtros de la página de información sobre herramientas). Power BI muestra entonces la página de información sobre herramientas cuando los usuarios mantienen el puntero sobre los objetos visuales que usan esos campos.`,incorrects_explanation:`• A: La página de información sobre herramientas (tooltip) se filtra automáticamente según el contexto del punto de datos; no se configuran filtros en el objeto visual (visual) de destino.
• B: Allow use as tooltip se establece en la página de información sobre herramientas, no en la página que contiene el objeto visual de destino.`,referencies:`Microsoft Learn – Create tooltips based on report pages (https://learn.microsoft.com/power-bi/create-reports/desktop-tooltips)`},65:{question:`Tiene un modelo de Power BI que contiene una tabla llamada Date. La tabla Date contiene las siguientes columnas:

• Date
• Fiscal Year
• Fiscal Quarter
• Month Name
• Calendar Year
• Week Number
• Month Number
• Calendar Quarter

Debe crear una tabla calculada (calculated table) basada en la tabla Date. La tabla calculada debe contener solo combinaciones únicas de valores de Calendar Year, Calendar Quarter y Calendar Month.

¿Qué función DAX debe incluir en la definición de la tabla?`,options:{type:`single`,answers:{A:`DATATABLE`,B:`ADDCOLUMNS`,C:`SUMMARIZE`,D:`CALCULATE`}},answer:`C`,alert:``,explanation:`SUMMARIZE devuelve una tabla con una fila por cada combinación distinta de las columnas de agrupación, por lo que produce exactamente las combinaciones únicas requeridas:

Calendar Periods =
SUMMARIZE (
    'Date',
    'Date'[Calendar Year],
    'Date'[Calendar Quarter],
    'Date'[Month Name]
)`,incorrects_explanation:`• A: DATATABLE declara una tabla estática insertada; no deriva valores de una tabla existente.
• B: ADDCOLUMNS agrega columnas calculadas (calculated columns) a una tabla, pero no agrupa las filas en combinaciones únicas.
• D: CALCULATE evalúa una expresión en un contexto de filtro (filter context) modificado; no agrupa una tabla.`,referencies:`Microsoft Learn – SUMMARIZE function (DAX) (https://learn.microsoft.com/dax/summarize-function-dax)`},66:{question:`En Power BI Desktop, tiene un conjunto de datos (dataset) que contiene una tabla. Crea un objeto visual (visual) de tabla en una página de un informe de Power BI como se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-66.png

Debe configurar el objeto visual para que muestre la imagen a la que se hace referencia en lugar de la dirección URL en la columna Plant Image. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Establecer Data category del campo Plant Image en Image URL.`,B:`Establecer Data type del campo Plant Image en Binary.`,C:`Establecer Data category del campo Plant Image en Web URL.`,D:`Desde la pestaña Formatting, seleccionar Values y, a continuación, establecer URL icons en On para la tabla.`}},answer:`A`,alert:``,explanation:`Para mostrar imágenes en una tabla, una matriz (matrix), una segmentación de datos (slicer) o una tarjeta (card), seleccione la columna que contiene las direcciones URL de las imágenes y, en la cinta de opciones Column tools, establezca Data category en Image URL. Power BI representa entonces la imagen en lugar del texto de la dirección URL.`,incorrects_explanation:`• B: La columna contiene texto de direcciones URL, no bytes de imágenes; las columnas Binary no se pueden mostrar en los objetos visuales (visuals).
• C: Web URL representa un hipervínculo en el que se puede hacer clic, no la imagen.
• D: URL icon solo reemplaza una dirección URL web por un icono de vínculo; no representa imágenes.`,referencies:`Microsoft Learn – Display images in a table, matrix, or slicer in a report (https://learn.microsoft.com/power-bi/create-reports/power-bi-images-tables)
Microsoft Learn – Data categorization in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-data-categorization)`},67:{question:`Tiene un informe de Power BI. El informe contiene un gráfico de líneas (line chart) que muestra datos de ventas de varias regiones.

Debe agregar al informe un elemento que permita a los usuarios filtrar los datos de ventas para incluir solo una región seleccionada.

¿Qué dos elementos logran el objetivo? Cada respuesta correcta presenta una solución completa.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`un objeto visual (visual) de segmentación de datos (slicer)`,B:`un filtro de obtención de detalles (drillthrough)`,C:`un objeto visual (visual) de tabla`,D:`un objeto visual (visual) de tarjeta (card)`,E:`un objeto visual (visual) de indicador clave de rendimiento (KPI)`}},answer:[`A`,`C`],alert:``,explanation:`Una segmentación de datos (slicer) por Region es el filtro estándar en el lienzo (canvas). Un objeto visual (visual) de tabla que enumere las regiones también funciona: de forma predeterminada, al seleccionar una fila se filtran de forma cruzada (o se resaltan de forma cruzada) los demás objetos visuales de la página, por lo que el gráfico de líneas (line chart) se filtra por la región seleccionada (la interacción se puede establecer en Filter).`,incorrects_explanation:`• B: Un filtro de obtención de detalles (drillthrough) navega a otra página; no filtra el gráfico de líneas (line chart) de la página actual.
• D: Una tarjeta (card) muestra un único valor y no ofrece ninguna selección de región para filtrar otros objetos visuales (visuals).
• E: Un objeto visual de KPI muestra una única métrica frente a un objetivo y no se puede usar para elegir una región.`,referencies:`Microsoft Learn – Slicers in Power BI (https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-slicers)
Microsoft Learn – Change how visuals interact in a Power BI report (https://learn.microsoft.com/power-bi/create-reports/service-reports-visual-interactions)`},68:{question:`Planea usar Power BI para crear un informe trimestral de beneficios que cumpla los siguientes requisitos:

• Destaca el porcentaje de los beneficios totales aportado por cada categoría de producto en dólares y como porcentaje
• Compara los márgenes de beneficio entre las regiones de ventas

¿Qué tipo de objeto visual (visual) debe usar para cada requisito? Para responder, arrastre los objetos visuales adecuados a los requisitos correctos. Cada objeto visual puede usarse una vez, más de una vez o ninguna.

NOTA: Cada selección correcta vale un punto.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-68.png`,answers:{1:`Gráfico de áreas (area chart)`,2:`Gráfico de embudo (funnel chart)`,3:`Tarjeta de varias filas (multi-row card)`,4:`Gráfico circular (pie chart)`,5:`Gráfico de barras apiladas (stacked bar chart)`}},answer:{"Destaca el porcentaje de los beneficios totales aportado por cada categoría de producto en dólares y como porcentaje":`4`,"Compara los márgenes de beneficio entre las regiones de ventas":`5`},alert:``,explanation:`Un gráfico circular (pie chart) muestra una relación de las partes con el todo: cada sector es la proporción de una categoría en el beneficio total, y las etiquetas de datos (data labels) pueden mostrar tanto el valor como el porcentaje del total.

Un gráfico de barras (bar chart) es la mejor opción para comparar un valor entre categorías discretas, como las regiones de ventas; el gráfico de barras apiladas (stacked bar chart) es la única opción de tipo barra disponible.`,incorrects_explanation:``,referencies:`Microsoft Learn – Visualization types in Power BI (https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a)`},69:{question:`Planea usar Power BI para crear facturas de venta para los clientes. La solución debe cumplir los siguientes requisitos:

• Las facturas de venta deben exportarse en formato PDF.
• Las exportaciones a PDF deben mostrar todas las columnas y filas con claridad.

¿Qué debe crear?`,options:{type:`single`,answers:{A:`un informe paginado (paginated report) que contenga una tabla`,B:`un informe interactivo que contenga una matriz (matrix)`,C:`un panel (dashboard) que contenga una tabla`,D:`un informe interactivo que contenga una tabla`}},answer:`A`,alert:``,explanation:`Los informes paginados (paginated reports) están diseñados para la impresión y la exportación a PDF (documentos con precisión de píxel, como las facturas). Una tabla en un informe paginado se extiende por tantas páginas como sea necesario, por lo que todas las filas y columnas se representan en el PDF.`,incorrects_explanation:`• B: Exportar una página de un informe interactivo captura solo lo que está visible; las filas de la matriz (matrix) que requieren desplazamiento no se exportan.
• C: Los paneles (dashboards) sirven para supervisar de un vistazo y no están diseñados para generar documentos de varias páginas.
• D: Una tabla en un informe interactivo exporta solo las filas visibles, no todas.`,referencies:`Microsoft Learn – What are paginated reports in Power BI? (https://learn.microsoft.com/power-bi/paginated-reports/paginated-reports-report-builder-power-bi)
Microsoft Learn – When to use paginated reports in Power BI (https://learn.microsoft.com/power-bi/guidance/report-paginated-or-power-bi)`},70:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados.

Tiene un origen que contiene una columna. La columna contiene datos que distinguen mayúsculas de minúsculas. Tiene un modelo semántico de Power BI (Power BI semantic model) en modo DirectQuery. Se conecta al modelo y descubre que contiene valores no definidos y errores.

Debe resolver el problema.

Solución: Cambia el modo del modelo semántico.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:`Pregunta de una serie con varias soluciones; la solución correcta de la serie es normalizar las mayúsculas y minúsculas y agregar una clave de índice en el origen. Cambiar el modo no resuelve la diferencia en la distinción de mayúsculas y minúsculas, por lo que se mantiene "No".`,explanation:`El motor de Power BI (VertiPaq/Analysis Services) compara el texto sin distinguir mayúsculas de minúsculas, mientras que el origen sí las distingue. Por lo tanto, los valores que solo difieren en mayúsculas y minúsculas (por ejemplo, "ABC" y "abc") se tratan de forma incoherente, lo que provoca valores inesperados o no definidos y errores.

Cambiar el modo de almacenamiento (storage mode) no lo soluciona: en modo Import, el motor sigue sin distinguir mayúsculas de minúsculas, por lo que los valores se contraerían o provocarían errores de clave duplicada. El problema debe corregirse en el nivel de los datos, por ejemplo, normalizando las mayúsculas y minúsculas en el origen o agregando una clave de índice única.`,incorrects_explanation:`• A: Cambiar el modo de almacenamiento (storage mode) no elimina la discrepancia en la distinción de mayúsculas y minúsculas entre el origen y el motor de Power BI.`,referencies:`Microsoft Learn – DirectQuery in Power BI (https://learn.microsoft.com/power-bi/connect-data/desktop-directquery-about)
Microsoft Learn – Use composite models / storage mode in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-storage-mode)`},71:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados.

Tiene un modelo de datos de Power BI que importa una tabla de fechas (date table) y una tabla de ventas desde un origen de datos (data source) de base de datos de Azure SQL. La tabla de ventas tiene las siguientes claves externas (foreign keys) de fecha:

• Due Date
• Order Date
• Delivery Date

Debe permitir el análisis de las ventas a lo largo del tiempo en función de las tres fechas al mismo tiempo.

Solución: Desde el panel Data, cambia el nombre de la tabla de fechas a Due Date. Usa una expresión DAX para crear Order Date y Delivery Date como tablas calculadas (calculated tables). Crea relaciones activas entre la tabla de ventas y cada tabla de fechas.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`Esto implementa el patrón de dimensión realizadora de roles (role-playing dimension) con una tabla de fechas (date table) por rol. Las tablas calculadas (calculated tables) como Order Date = 'Due Date' copian la tabla de fechas, y cada copia tiene su propia relación activa con la clave externa (foreign key) correspondiente de la tabla de ventas.

Como todas las relaciones son activas e independientes, los usuarios pueden filtrar y agrupar por fecha de vencimiento, fecha de pedido y fecha de entrega al mismo tiempo en el mismo informe.`,incorrects_explanation:`• B: Crear una tabla por cada fecha realizadora de roles, cada una con una relación activa, es un diseño válido y documentado.`,referencies:`Microsoft Learn – Relationship guidance: active vs inactive relationships (https://learn.microsoft.com/power-bi/guidance/relationships-active-inactive)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/power-bi/guidance/star-schema)`},72:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados.

Tiene un modelo de datos de Power BI que importa una tabla de fechas (date table) y una tabla de ventas desde un origen de datos (data source) de base de datos de Azure SQL. La tabla de ventas tiene las siguientes claves externas (foreign keys) de fecha:

• Due Date
• Order Date
• Delivery Date

Debe permitir el análisis de las ventas a lo largo del tiempo en función de las tres fechas al mismo tiempo.

Solución: Crea medidas (measures) que usan la función DAX USERELATIONSHIP para filtrar las ventas según las relaciones inactivas (inactive relationships) entre la tabla de ventas y la tabla de fechas.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:`El original indicaba "Sí". Las directrices de Microsoft indican que, para analizar las tres fechas al mismo tiempo (filtrando por varias fechas simultáneamente), se necesita una tabla de fechas (date table) por rol con relaciones activas; USERELATIONSHIP solo activa una relación dentro de una medida (measure), por lo que la respuesta es "No". También se ha eliminado un párrafo de otra pregunta que se había mezclado en el texto de la pregunta.`,explanation:`Con una única tabla de fechas (date table), solo una relación (por ejemplo, Order Date) puede estar activa; USERELATIONSHIP activa otra relación solo dentro de una medida (measure) específica. Por lo tanto, cada medida sigue segmentando las ventas por un solo rol de fecha a la vez a través de la misma tabla de fechas.

No es posible filtrar por dos o tres fechas distintas simultáneamente (por ejemplo, pedidos realizados en enero que se entregaron en febrero), porque solo hay un conjunto de columnas de fecha por el que filtrar. Analizar las tres fechas al mismo tiempo requiere una tabla de fechas independiente por rol, cada una con una relación activa.`,incorrects_explanation:`• A: Las medidas (measures) con USERELATIONSHIP permiten comparar medidas por distintos roles de fecha, pero no se puede filtrar por las tres fechas simultáneamente con una sola tabla de fechas (date table).`,referencies:`Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/dax/userelationship-function-dax)
Microsoft Learn – Relationship guidance: active vs inactive relationships (https://learn.microsoft.com/power-bi/guidance/relationships-active-inactive)`},73:{question:`Crea un informe de Power BI llamado Summary1. Descubre que Summary1 es lento. Ejecuta Performance analyzer para identificar las métricas de rendimiento de Summary1.

¿Qué dos métricas muestran la duración de la ejecución en Performance analyzer? Cada respuesta correcta presenta parte de la solución.

NOTA: Cada respuesta correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Top Operations`,B:`Dependencies`,C:`Server requests`,D:`DAX query`,E:`Visual display`}},answer:[`D`,`E`],alert:``,explanation:`Para cada objeto visual (visual), Performance analyzer informa de la duración de tres categorías: DAX query (tiempo desde el envío de la consulta hasta la recepción de los resultados del motor de Analysis Services), Visual display (tiempo para representar el objeto visual, incluida la recuperación de imágenes y la geocodificación) y Other (preparación de consultas, espera de otros objetos visuales, procesamiento en segundo plano). De las opciones enumeradas, DAX query y Visual display son métricas de duración.`,incorrects_explanation:`• A: Top Operations no es una categoría de Performance analyzer.
• B: Dependencies no es una métrica de duración; el tiempo de espera de otros objetos visuales (visuals) se incluye en Other.
• C: Server requests no es una categoría de Performance analyzer; el tiempo de consulta se notifica como DAX query.`,referencies:`Microsoft Learn – Use Performance Analyzer to examine report element performance (https://learn.microsoft.com/power-bi/create-reports/desktop-performance-analyzer)`},74:{question:`Intenta usar Power Query Editor para crear una columna personalizada (custom column) y recibe el mensaje de error que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-74-1.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"El error está causado por [opción].":{1:`valores de error en los datos de origen`,2:`tipos de datos que no coinciden`,3:`valores NULL`},"El resultado deseado de la columna personalizada (custom column) es [opción].":{1:`1A`,2:`A&1`,3:`A1`}},answer_image:`image/PL-300/PL-300-options-74-2.png`},answer:{"El error está causado por [opción].":`2`,"El resultado deseado de la columna personalizada (custom column) es [opción].":`3`},alert:``,explanation:`El mensaje Expression.Error: We cannot apply operator & to types Text and Number (Left = A, Right = 1) significa que el operador de concatenación & recibió un valor Text y un valor Number. En M, & combina texto con texto (o listas/registros), por lo que los tipos no coinciden.

La expresión intenta unir "A" y 1 en ese orden, por lo que el resultado previsto es "A1". Convertir el número en texto lo soluciona:

[ColumnA] & Text.From([Column1])`,incorrects_explanation:``,referencies:`Microsoft Learn – Operators in the Power Query M language (https://learn.microsoft.com/powerquery-m/operators)
Microsoft Learn – Text.From (https://learn.microsoft.com/powerquery-m/text-from)`},75:{question:`Tiene un modelo semántico (semantic model) de Power BI. Descubre que el modelo semántico contiene valores que se muestran como errores. Debe usar las características de generación de perfiles de datos (data profiling) de Power Query para obtener una vista previa de los datos e identificar los problemas.

¿Qué debe seleccionar para obtener información sobre el número de errores del modelo y qué debe seleccionar para resolver los errores? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada respuesta correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"Para obtener información, seleccionar":{1:`Column distribution`,2:`Column quality`,3:`Formula Bar`,4:`Monospaced`},"Para resolver los errores, seleccionar":{1:`Keep Errors`,2:`Remove Duplicates`,3:`Remove Empty`,4:`Replace Errors`}}},answer:{"Para obtener información, seleccionar":`2`,"Para resolver los errores, seleccionar":`4`},alert:``,explanation:`Column quality (pestaña View > Data preview) muestra, debajo de cada encabezado de columna, el porcentaje de valores Valid, Error y Empty, por lo que ofrece información inmediata sobre cuántos errores existen.

Replace Errors (pestaña Transform o menú contextual de la columna) reemplaza cada valor de error de las columnas seleccionadas por un valor que usted especifique, como null o 0, lo que resuelve los errores. Keep Errors solo aísla las filas con errores, y Remove Duplicates/Remove Empty no abordan los errores.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/power-query/data-profiling-tools)
Microsoft Learn – Dealing with errors in Power Query (https://learn.microsoft.com/power-query/dealing-with-errors)`},76:{question:`Usa Power BI Desktop para abrir un archivo PBIX que contiene un origen de datos (data source) de Microsoft Excel. Intenta actualizar los datos y recibe el siguiente mensaje de error:

Expression.Error: The column 'Cost' of the table wasn't found.

¿Cuál es una posible causa del error?`,options:{type:`single`,answers:{A:`Se cambió el nombre de la columna Cost en el origen de datos (data source).`,B:`Los datos de la columna Cost no se pueden convertir al tipo de datos de destino.`,C:`El nivel de privacidad (privacy level) del origen de datos (data source) no permite combinar los datos con otros orígenes de datos.`,D:`El archivo de origen se movió a una nueva ubicación.`}},answer:`A`,alert:``,explanation:`Los pasos de Power Query como Changed Type o Renamed Columns hacen referencia a las columnas por su nombre. Si se cambia el nombre de la columna Cost (o se quita) en el origen de Excel, la siguiente actualización (refresh) produce el error "The column 'Cost' of the table wasn't found".`,incorrects_explanation:`• B: Un problema de conversión produce valores DataFormat.Error en el nivel de celda, no un error de columna no encontrada.
• C: Los conflictos de nivel de privacidad (privacy level) producen un error Formula.Firewall.
• D: Un archivo movido produce un DataSource.Error (archivo no encontrado), no un error de columna no encontrada.`,referencies:`Microsoft Learn – Dealing with errors in Power Query (https://learn.microsoft.com/power-query/dealing-with-errors)`},77:{question:`Intenta conectar Power BI Desktop a una base de datos de Cassandra. En la lista de conectores de Get Data, descubre que no hay ningún conector específico para la base de datos de Cassandra.

Debe seleccionar un conector de datos alternativo que se conecte a la base de datos. ¿Qué tipo de conector debe elegir?`,options:{type:`single`,answers:{A:`Microsoft SQL Server database`,B:`ODBC`,C:`OLE DB`,D:`OData`}},answer:`B`,alert:``,explanation:`Cuando no hay un conector nativo, use una interfaz genérica. Cassandra proporciona controladores ODBC; después de instalar el controlador (y, opcionalmente, configurar un DSN), el conector ODBC de Power BI puede importar datos de la base de datos.`,incorrects_explanation:`• A: El conector de SQL Server solo se conecta a SQL Server.
• C: OLE DB es una interfaz genérica, pero a Cassandra se accede mediante controladores ODBC, que es la respuesta esperada.
• D: OData requiere un servicio REST sobre los datos; no es un conector directo de base de datos.`,referencies:`Microsoft Learn – Connect to ODBC data sources in Power BI Desktop (https://learn.microsoft.com/power-bi/connect-data/desktop-connect-using-generic-interfaces)
Microsoft Learn – ODBC connector (https://learn.microsoft.com/power-query/connectors/odbc)`},78:{question:`Está generando perfiles de datos mediante Power Query Editor. Tiene una tabla que contiene una columna llamada column1. Column statistics y Value distribution para column1 se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-78-1.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Hay [opción] solo una vez.":{1:`20 valores que aparecen`,2:`365 valores que aparecen`,3:`277,329 valores que aparecen`,4:`un valor que aparece`},"La especie Pear, Flowering se encuentra con más frecuencia en column1 que la especie [opción].":{1:`Ash, Green`,2:`Crabapple, Flowering`,3:`Elm, American`,4:`Spruce, Blue`}},answer_image:`image/PL-300/PL-300-options-78-2.png`},answer:{"Hay [opción] solo una vez.":`1`,"La especie Pear, Flowering se encuentra con más frecuencia en column1 que la especie [opción].":`3`},alert:`La ilustración solo muestra las primeras barras de la distribución; la segunda respuesta (Elm, American) se basa en la imagen de la solución original y no se puede verificar por completo con la ilustración.`,explanation:`En Column statistics, Unique es el número de valores que aparecen exactamente una vez en la columna (Distinct es el número de valores diferentes). Unique = 20, por lo que hay 20 valores que aparecen solo una vez.

Value distribution ordena los valores del más frecuente al menos frecuente. Ash, Green es el valor más frecuente, por lo que Pear, Flowering no puede ser más frecuente que él. En la distribución completa, Pear, Flowering aparece por encima de Elm, American, por lo que se encuentra con más frecuencia que Elm, American.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/power-query/data-profiling-tools)`},79:{question:`Tiene un informe de Power BI que contiene el objeto visual (visual) que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-79.png

Debe hacer que el objeto visual sea más accesible para los usuarios que tienen deficiencia en la visión del color. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Cambiar a blanco el color de fuente de los valores de la columna Sales.`,B:`Cambiar el color de fondo rojo a naranja.`,C:`Agregar medidas (measures) adicionales a los valores de la tabla.`,D:`Agregar iconos para representar el estado de ventas de cada producto.`}},answer:`D`,alert:``,explanation:`La tabla usa únicamente los colores de fondo rojo y verde para mostrar el estado de ventas, que los usuarios con deficiencia en la visión del color (especialmente rojo-verde) no pueden distinguir. Las directrices de accesibilidad indican que no se debe usar el color como única forma de transmitir información. Los iconos de formato condicional (conditional formatting) agregan una indicación basada en la forma para cada estado.`,incorrects_explanation:`• A: El texto blanco no agrega una indicación distinta del color y puede reducir el contraste.
• B: Naranja frente a verde sigue dependiendo únicamente del color.
• C: Más medidas (measures) recargan el contenido sin indicar el estado de una forma que no dependa del color.`,referencies:`Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/power-bi/create-reports/desktop-accessibility-creating-reports)
Microsoft Learn – Apply conditional formatting in tables and matrixes (https://learn.microsoft.com/power-bi/create-reports/desktop-conditional-table-formatting)`},80:{question:`Está diseñando el modelo de datos para un modelo semántico (semantic model) de Power BI. Tiene las siguientes tablas en el esquema en estrella (star schema): Date, Patient, Test y Test Result. (No se pudo representar la ilustración con las definiciones de las tablas a partir del PDF de origen. La tabla Test Result registra cada prueba administrada con su valor de resultado y claves a Date, Patient y Test; la tabla Patient contiene columnas como Patient key, Patient source ID, Date of birth y Last name.)

¿Qué tabla es la tabla de hechos (fact table) del esquema en estrella y qué columna de la tabla Patient es la clave suplente (surrogate key) del esquema en estrella? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"Tabla de hechos (fact table)":{1:`Test Result`},"Clave suplente (surrogate key) (tabla Patient)":{1:`Patient key`}}},answer:{"Tabla de hechos (fact table)":`1`,"Clave suplente (surrogate key) (tabla Patient)":`1`},alert:`No se pudieron extraer del PDF las imágenes de la ilustración y del área de respuesta; el texto de la pregunta se ha reconstruido a partir de la explicación original.`,explanation:`En un esquema en estrella (star schema), la tabla de hechos (fact table) almacena eventos u observaciones con medidas (measures) numéricas y claves externas (foreign keys) a las dimensiones. Test Result registra cada prueba administrada con su valor de resultado y hace referencia a Date, Patient y Test, por lo que es la tabla de hechos.

Una clave suplente (surrogate key) es un identificador único generado por el sistema para cada fila de dimensión, sin significado empresarial, que se usa para relacionar la dimensión con la tabla de hechos. Patient key es la clave suplente; Patient source ID es la clave natural (empresarial) del sistema de origen, y Date of birth y Last name son atributos descriptivos.`,incorrects_explanation:``,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/power-bi/guidance/star-schema)`},81:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) que contiene dos consultas. Descubre que un informe basado en el modelo tiene problemas de rendimiento. Planea usar Power Query para reducir los datos cargados en el modelo.

¿Qué dos acciones debe realizar? Cada respuesta correcta presenta parte de la solución.

NOTA: Cada respuesta correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Aplicar técnicas de agrupación y resumen.`,B:`Combinar las consultas mediante Append.`,C:`Quitar las columnas y filas innecesarias.`,D:`Combinar (merge) las consultas mediante Merge.`,E:`Crear un nuevo grupo de consultas.`}},answer:[`A`,`C`],alert:``,explanation:`Las técnicas de reducción de datos de Microsoft para los modelos de Import incluyen quitar columnas innecesarias, quitar filas innecesarias (filtrado) y agrupar y resumir a un nivel de detalle superior. Estas reducen el volumen de datos cargados, lo que da lugar a un modelo más pequeño, actualizaciones (refreshes) más rápidas y un mejor rendimiento de las consultas.`,incorrects_explanation:`• B: Append apila las filas de ambas consultas; no reduce el total de datos cargados.
• D: Merge combina tablas y normalmente agrega columnas; no reduce los datos.
• E: Los grupos de consultas solo organizan las consultas en el editor; no tienen ningún efecto en los datos cargados.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Group by or summarize rows (https://learn.microsoft.com/power-query/group-by)`},82:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna.

Tiene una puerta de enlace de datos local (on-premises data gateway). Debe reducir la cantidad de datos enviados a través de la puerta de enlace por los modelos semánticos (semantic models) que se ejecutan en el modo de almacenamiento (storage mode) Import.

Solución: Crea agregaciones (aggregations) para resumir los resultados.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:`Respuesta discutida: si "agregaciones (aggregations)" se interpretara como agrupar los datos en Power Query con plegado de consultas (query folding), sí se reducirían los datos. Se mantiene "No" porque la característica de agregaciones de Power BI no reduce el volumen que pasa por la puerta de enlace (gateway) en modo Import.`,explanation:`Las agregaciones de Power BI (Power BI aggregations) (definidas por el usuario o automáticas) están diseñadas para acelerar las consultas sobre tablas de DirectQuery grandes respondiendo a las consultas de alto nivel desde una tabla resumida almacenada en caché. En un modelo que está por completo en modo Import, todos los datos definidos por las consultas se siguen importando a través de la puerta de enlace (gateway) en cada actualización (refresh), por lo que agregar agregaciones no reduce los datos enviados a través de la puerta de enlace.

Para reducir el tráfico de la puerta de enlace en los modelos de Import, reduzca los datos en el origen: filtre filas, quite columnas o configure la actualización incremental (incremental refresh) para que solo se actualicen las particiones (partitions) recientes.`,incorrects_explanation:`• A: Las agregaciones (aggregations) del modelo no cambian la cantidad de datos que una actualización (refresh) de Import extrae a través de la puerta de enlace (gateway).`,referencies:`Microsoft Learn – User-defined aggregations (https://learn.microsoft.com/power-bi/transform-model/aggregations-advanced)
Microsoft Learn – Incremental refresh and real-time data for semantic models (https://learn.microsoft.com/power-bi/connect-data/incremental-refresh-overview)`},83:{question:`Usa Power Query Editor para revisar una consulta que contiene una columna llamada Country. Debe ver la siguiente información en la vista Data preview para la columna Country:

• El porcentaje de valores que contienen errores
• El recuento de valores vacíos

¿Qué debe habilitar? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"El porcentaje de valores que contienen errores":{1:`Column distribution`,2:`Column profile`,3:`Column quality`},"El recuento de valores vacíos":{1:`Column distribution`,2:`Column profile`,3:`Column quality`}}},answer:{"El porcentaje de valores que contienen errores":`3`,"El recuento de valores vacíos":`2`},alert:`No se pudieron extraer las imágenes del área de respuesta; las opciones se han reconstruido a partir de la explicación original.`,explanation:`Column quality muestra, debajo de cada encabezado de columna, el porcentaje de valores Valid, Error y Empty.

Column profile abre un panel debajo de la vista previa de los datos con Column statistics, que incluye recuentos exactos como Count, Error, Empty, Distinct y Unique, además del gráfico de distribución de valores. Column distribution solo muestra los recuentos de valores distintos y únicos y el gráfico de frecuencias; no muestra errores ni valores vacíos.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/power-query/data-profiling-tools)`},84:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) llamado Model1 que contiene dos campos llamados Sales y Quarter. Model1 contiene una medida (measure) DAX que suma la columna Sales.

Debe crear un informe que contenga el objeto visual (visual) que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-84.png

La solución NO debe requerir medidas DAX adicionales. ¿Qué tipo de objeto visual debe usar?`,options:{type:`single`,answers:{A:`gráfico de cinta (ribbon chart)`,B:`gráfico de líneas (line chart)`,C:`gráfico de áreas 100 % apiladas (100% stacked area chart)`,D:`gráfico de áreas (area chart)`}},answer:`C`,alert:`El original indicaba D (gráfico de áreas (area chart)) y decía que la ilustración mostraba una única serie con valores absolutos. La imagen muestra cuatro productos apilados con el eje Y de 0% a 100%, que es un gráfico de áreas 100 % apiladas (100% stacked area chart) (C), el cual calcula los porcentajes sin medidas (measures) DAX adicionales.`,explanation:`La ilustración muestra la proporción de ventas de Product A–D por trimestre, con el eje Y de 0% a 100% y las áreas apiladas sumando siempre 100%. Se trata de un gráfico de áreas 100 % apiladas (100% stacked area chart): se coloca Quarter en el eje X, Category en Legend y la medida (measure) de ventas existente en Values, y el objeto visual (visual) calcula los porcentajes por sí mismo, por lo que no se necesita ninguna medida DAX adicional.`,incorrects_explanation:`• A: Un gráfico de cinta (ribbon chart) muestra los cambios de clasificación con cintas entre columnas, no áreas de porcentaje.
• B: Un gráfico de líneas (line chart) muestra líneas sin áreas rellenas apiladas ni una escala de 100%.
• D: Un gráfico de áreas (area chart) estándar (o un gráfico de áreas apiladas (stacked area chart)) traza valores absolutos; mostrar cada producto como porcentaje del total requeriría una medida (measure) de porcentaje adicional.`,referencies:`Microsoft Learn – Visualization types in Power BI (https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a)
Microsoft Learn – Basic area chart (https://learn.microsoft.com/power-bi/visuals/power-bi-line-chart)`},85:{question:`Tiene un informe de Power BI que contiene un gráfico de barras (bar chart). El gráfico de barras muestra las ventas por país.

Debe asegurarse de que se pueda acceder a un resumen de los datos mostrados en el gráfico de barras mediante un lector de pantalla. ¿Qué debe configurar en el gráfico de barras?`,options:{type:`single`,answers:{A:`el orden de tabulación (tab order)`,B:`texto alternativo (alt text)`,C:`formato condicional (conditional formatting)`,D:`el orden de las capas`}},answer:`B`,alert:``,explanation:`El texto alternativo (alt text) describe un objeto visual (visual) a los usuarios de lectores de pantalla: cuando un usuario llega a un objeto visual, el lector de pantalla lee su tipo, su título y su texto alternativo. El texto alternativo puede ser estático o estar controlado por una medida (measure) (formato condicional (conditional formatting) del texto alternativo) para que resuma los datos actuales mostrados por el gráfico de barras (bar chart).`,incorrects_explanation:`• A: El orden de tabulación (tab order) controla el orden de navegación con el teclado, no lo que se lee sobre el contenido del objeto visual (visual).
• C: El formato condicional (conditional formatting) cambia la apariencia visual; no proporciona un resumen de texto.
• D: El orden de las capas controla el apilamiento de los objetos visuales superpuestos y no tiene nada que ver con los lectores de pantalla.`,referencies:`Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/power-bi/create-reports/desktop-accessibility-creating-reports)
Microsoft Learn – Consume Power BI reports by using accessibility features (https://learn.microsoft.com/power-bi/create-reports/desktop-accessibility-consuming-tools)`},86:{question:`Tiene un informe de Microsoft Power BI Desktop llamado Report1 que usa una base de datos de Azure SQL como origen de datos (data source). Un usuario llamado User1 planea crear un informe usando el mismo origen de datos que Report1.

Debe simplificar la conexión al origen de datos para User1. ¿Qué tipo de archivo debe crear?`,options:{type:`single`,answers:{A:`PBIDS`,B:`PBIT`,C:`XLSX`,D:`PBIX`}},answer:`A`,alert:``,explanation:`Un archivo de origen de datos de Power BI (Power BI data source) (.pbids) contiene solo los detalles de conexión de un origen de datos (por ejemplo, el servidor y la base de datos). Cuando User1 lo abre, Power BI Desktop se inicia y va directamente a la conexión de ese origen, solicitando solo las credenciales, por lo que User1 puede crear un informe nuevo sin configurar la conexión.`,incorrects_explanation:`• B: Una plantilla .pbit contiene toda la definición del informe (consultas, modelo, objetos visuales (visuals)), no solo una conexión simplificada.
• C: Un libro de Excel es en sí mismo un origen de datos (data source) y no puede contener una conexión reutilizable de Azure SQL para Power BI Desktop.
• D: Un .pbix es un informe completo con modelo y datos, no un archivo de conexión para empezar un informe nuevo.`,referencies:`Microsoft Learn – Use PBIDS files to get data (https://learn.microsoft.com/power-bi/connect-data/desktop-data-sources#use-pbids-files-to-get-data)`},87:{question:`Usa Power Query Editor para importar tres tablas llamadas Customers, Address y Country. En el sistema de origen, no todos los clientes tienen una dirección relacionada, pero todas las direcciones tienen un país relacionado.

Debe combinar (merge) todas las tablas en una única consulta. La solución debe optimizar el rendimiento de la actualización (refresh) de las consultas.

¿Qué tipo de combinación (join) debe usar para cada operación de combinación? Para responder, arrastre los tipos de combinación adecuados a las operaciones correctas. Cada tipo de combinación puede usarse una vez, más de una vez o ninguna.

NOTA: Cada selección correcta vale un punto.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-87.png`,answers:{1:`Inner`,2:`Left anti`,3:`Left outer`,4:`Right anti`,5:`Right outer`}},answer:{"Combinar (join) Customers con Address":`3`,"Combinar (join) Address con Country":`1`},alert:``,explanation:`Customers con Address: no todos los clientes tienen una dirección, por lo que se necesita una combinación left outer (left outer join) (con Customers como primera tabla) para conservar todos los clientes; una combinación inner descartaría los clientes sin dirección.

Address con Country: todas las direcciones tienen un país coincidente, por lo que una combinación inner devuelve las mismas filas que una combinación left outer. La combinación inner es la más restrictiva que cumple el requisito y suele ser la más eficiente, lo que optimiza el rendimiento de la actualización (refresh).`,incorrects_explanation:``,referencies:`Microsoft Learn – Merge queries overview (https://learn.microsoft.com/power-query/merge-queries-overview)
Microsoft Learn – Inner join (https://learn.microsoft.com/power-query/merge-queries-inner)`},88:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) que contiene cuatro consultas llamadas Query1, Query2, Query3 y Query4. Query1 carga los datos de los clientes en el modelo y las otras tres consultas hacen referencia a ella.

Descubre que la actualización (refresh) de datos del modelo es lenta.

Debe mejorar el tiempo de actualización de los datos. La solución debe minimizar los costes.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Ejecutar la función Table.Buffer en Query1.`,B:`Desde el portal de administración de Power BI, aumentar los valores de Capacity settings.`,C:`Volver a configurar Query1 como una entidad de flujo de datos (dataflow).`,D:`Duplicar Query1 en todas las demás consultas.`}},answer:`C`,alert:``,explanation:`Cuando otras consultas hacen referencia a Query1, cada una de ellas vuelve a evaluar Query1 durante la actualización (refresh), por lo que el origen de datos (data source) se consulta varias veces para los mismos datos de clientes.

Mover la lógica de Query1 a una entidad (tabla) de flujo de datos (dataflow) significa que el origen se consulta y se transforma una sola vez cuando se actualiza el flujo de datos. El modelo semántico (semantic model) lee entonces los datos ya preparados del flujo de datos, lo que elimina las evaluaciones redundantes en el origen. Los flujos de datos están disponibles con Power BI Pro, por lo que no se requiere ningún coste de capacidad (capacity) adicional.`,incorrects_explanation:`• A: Table.Buffer almacena una tabla en búfer en memoria dentro de una única evaluación de consulta; no evita que cada consulta que hace referencia a Query1 vuelva a evaluarla durante la actualización (refresh).
• B: Aumentar la capacidad (capacity) requiere recursos de capacidad Premium/Fabric, lo que añade costes e incumple el requisito.
• D: Duplicar Query1 sigue ejecutando varias veces la misma consulta de origen y añade sobrecarga de mantenimiento.`,referencies:`Microsoft Learn – Dataflows best practices (https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-best-practices)
Microsoft Learn – Introduction to dataflows and self-service data prep (https://learn.microsoft.com/en-us/power-bi/transform-model/dataflows/dataflows-introduction-self-service)
Microsoft Learn – Table.Buffer (https://learn.microsoft.com/en-us/powerquery-m/table-buffer)`},89:{question:`Usa Power Query Editor para cargar dos consultas llamadas Query1 y Query2.

Query1 produce el siguiente error: Expression.Error: The column 'Sales' of the table wasn't found.

Query2 produce el siguiente error: DataFormat.Error: We couldn't convert to Number. (Details: "NA").

¿Qué tipo de error se produjo en cada consulta? Para responder, arrastre los tipos de error adecuados a las consultas correctas. Cada tipo de error puede usarse una vez, más de una vez o ninguna.

NOTA: Cada selección correcta vale un punto.

(No se pudieron extraer del PDF de origen las imágenes de la ilustración con los mensajes de error y la lista de tipos de error.)`,options:{type:`draggable`,answers:{1:`Nivel de celda`,2:`Nivel de paso`}},answer:{Query1:`2`,Query2:`1`},alert:``,explanation:`Query1: un paso hace referencia a una columna ('Sales') que no existe en ese punto de la consulta. Se trata de un error de nivel de paso: impide que se cargue la consulta y Power Query muestra el error en un panel amarillo para ese paso.

Query2: la conversión del tipo de datos a Number falla solo para valores concretos (como "NA"). Se trata de un error de nivel de celda: la consulta se carga igualmente y las celdas afectadas muestran valores Error que puede inspeccionar, quitar o reemplazar.`,incorrects_explanation:``,referencies:`Microsoft Learn – Dealing with errors in Power Query (https://learn.microsoft.com/en-us/power-query/dealing-with-errors)
Microsoft Learn – Error handling (https://learn.microsoft.com/en-us/power-query/error-handling)`},90:{question:`Planea crear un informe de Power BI que se conectará a varios orígenes de datos (data sources). Uno de los orígenes de datos contiene registros fiscales.

Debe asegurarse de que otras consultas no puedan acceder a la información de los registros fiscales.

¿En qué valor debe establecer Privacy Level para el origen de datos?`,options:{type:`single`,answers:{A:`None`,B:`Private`,C:`Organizational`,D:`Public`}},answer:`B`,alert:``,explanation:`El nivel de privacidad (privacy level) Private está pensado para orígenes que contienen información sensible o confidencial. Un origen de datos (data source) Private está completamente aislado de otros orígenes de datos, por lo que Power Query no enviará sus datos a otros orígenes (por ejemplo, al plegar una consulta combinada), lo que protege los registros fiscales.`,incorrects_explanation:`• A: None omite los niveles de privacidad (privacy levels), por lo que los datos podrían combinarse y enviarse a otros orígenes.
• C: Los orígenes Organizational pueden combinarse con otros orígenes Organizational y Public; no proporciona un aislamiento completo.
• D: Public no impone ningún aislamiento y está pensado para datos de libre disposición.`,referencies:`Microsoft Learn – Power BI Desktop privacy levels (https://learn.microsoft.com/en-us/power-bi/enterprise/desktop-privacy-levels)
Microsoft Learn – Privacy levels in Power Query (https://learn.microsoft.com/en-us/power-query/privacy-levels)`},91:{question:`Tiene un modelo semántico (semantic model) que contiene una tabla llamada Sales. La tabla contiene las siguientes columnas:

• Order ID
• Product ID
• Sales Date
• Sales Amount

Debe crear una medida (measure) DAX que devuelva el importe total de ventas para las mismas fechas del año anterior.

¿Cómo debe completar la medida? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.

PrevYearTotalSalesAmount =
    [Box 1] (
        SUM ( Sales[Sales Amount] ),
        [Box 2] ( Sales[Sales Date] )
    )`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`CALCULATE`,2:`CALCULATETABLE`,3:`SUMX`},"Box 2":{1:`SAMEPERIODLASTYEAR`,2:`PARALLELPERIOD`,3:`PREVIOUSYEAR`}}},answer:{"Box 1":`1`,"Box 2":`1`},alert:``,explanation:`CALCULATE evalúa la expresión SUM(Sales[Sales Amount]) en un contexto de filtro (filter context) modificado definido por sus argumentos de filtro.

SAMEPERIODLASTYEAR devuelve el conjunto de fechas desplazadas un año hacia atrás desde las fechas del contexto actual, que es exactamente "las mismas fechas del año anterior".

PrevYearTotalSalesAmount =
CALCULATE (
    SUM ( Sales[Sales Amount] ),
    SAMEPERIODLASTYEAR ( Sales[Sales Date] )
)

CALCULATETABLE devuelve una tabla, no un valor escalar, y SUMX necesita una tabla como primer argumento. PARALLELPERIOD y PREVIOUSYEAR devuelven el año anterior completo (o períodos desplazados completos), no las mismas fechas.`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – SAMEPERIODLASTYEAR function (DAX) (https://learn.microsoft.com/en-us/dax/sameperiodlastyear-function-dax)`},92:{question:`Planea generar un gráfico de líneas (line chart) para visualizar y comparar los datos de ventas de los últimos seis meses de varias series.

Debe aumentar la accesibilidad del objeto visual (visual).

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Configurar un marcador único para cada serie.`,B:`Configurar un color distinto para cada serie.`,C:`Reemplazar el texto largo por abreviaturas y acrónimos.`,D:`Mover la información importante a una información sobre herramientas (tooltip).`}},answer:`A`,alert:``,explanation:`El diseño accesible no debe depender únicamente del color para transmitir información. Para los gráficos de líneas (line charts), Microsoft recomienda usar una forma de marcador diferente para cada serie, de modo que los usuarios con deficiencias en la visión del color (o que vean una copia impresa en blanco y negro) puedan seguir distinguiendo las líneas.`,incorrects_explanation:`• B: Los colores distintos por sí solos no son suficientes para los usuarios con deficiencias en la visión del color.
• C: Las abreviaturas y los acrónimos hacen que el contenido sea más difícil de entender y de leer con un lector de pantalla.
• D: La información sobre herramientas (tooltip) requiere mantener el puntero encima y es difícil de alcanzar con el teclado o los lectores de pantalla; la información importante debe estar visible.`,referencies:`Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports)`},93:{question:`Planea usar Power Query Editor para obtener datos de una API. La API devuelve una respuesta JSON. Tiene un nombre de usuario y una contraseña para la API.

¿Qué origen de datos (data source) y qué método de autenticación debe usar para conectarse a la API? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"Origen de datos (data source)":{1:`Dataflows`,2:`JSON`,3:`OData`,4:`Web`},Autenticación:{1:`Anonymous`,2:`Basic`,3:`Organizational account`,4:`Web API`}},answer_image:`image/PL-300/PL-300-options-93.png`},answer:{"Origen de datos (data source)":`4`,Autenticación:`2`},alert:``,explanation:`El conector Web (Web.Contents) llama a cualquier punto de conexión (endpoint) HTTP mediante su dirección URL y puede analizar la respuesta JSON. El conector JSON está pensado para archivos JSON, y OData solo se aplica a fuentes de OData.

La autenticación Basic envía un nombre de usuario y una contraseña con la solicitud, lo que coincide con las credenciales que tiene. La autenticación Web API es para una clave de API, y Organizational account es para el inicio de sesión de Microsoft Entra ID.`,incorrects_explanation:``,referencies:`Microsoft Learn – Web connector (https://learn.microsoft.com/en-us/power-query/connectors/web/web)
Microsoft Learn – Authentication with a data source (https://learn.microsoft.com/en-us/power-query/connector-authentication)`},94:{question:`Usa Power Query Editor para revisar una consulta (ilustración no disponible en el origen).

Cada valor de Region aparece solo en la fila donde se produjo por primera vez. Cada aparición posterior del valor de Region está en blanco.

Debe asegurarse de que cada fila contenga el valor correcto que no esté en blanco. La solución debe minimizar el esfuerzo de desarrollo.

¿Qué columna debe seleccionar y qué acción debe realizar en la columna? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{Columna:{1:`Region`},Acción:{1:`Fill down.`}}},answer:{Columna:`1`,Acción:`1`},alert:``,explanation:`La columna Region contiene valores null debajo de cada primera aparición de una región. Fill down copia el último valor no null en las celdas null situadas debajo hasta que se encuentra el siguiente valor no null, que es exactamente lo que se requiere con un solo paso.

Fill up funciona en la dirección opuesta, Replace values requeriría trabajo manual valor por valor, y Unpivot cambia la estructura de la tabla en lugar de rellenar los valores que faltan.`,incorrects_explanation:``,referencies:`Microsoft Learn – Fill values in a column (https://learn.microsoft.com/en-us/power-query/fill-values-column)`},95:{question:`Tiene una tabla llamada DimCountries que contiene una columna llamada Country como se muestra en la siguiente tabla.

image/PL-300/PL-300-options-95.png

Planea usar DimCountries como dimensión en un informe.

Debe asegurarse de que la columna Country de DimCountries muestre cada país una sola vez.

¿Qué dos acciones debe realizar en la columna Country? Cada respuesta correcta presenta parte de la solución.

NOTA: Cada respuesta correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Reemplazar los campos vacíos.`,B:`Aplicar una transformación Clean.`,C:`Quitar los valores duplicados.`,D:`Cambiar Data category a Country.`,E:`Aplicar una transformación Capitalize Each Word.`}},answer:[`C`,`E`],alert:`El original indicaba B y C, con una explicación sobre 'United Kingdom' con espacios, que no aparece en la tabla. La tabla muestra duplicados que solo difieren en mayúsculas y minúsculas (Afghanistan/afghanistan, Andorra/andorra), por lo que se necesita 'Capitalize Each Word' (E) y, después, 'Remove duplicates' (C).`,explanation:`La columna contiene valores que solo difieren en mayúsculas y minúsculas, como "Afghanistan"/"afghanistan" y "Andorra"/"andorra". Las comparaciones de Power Query distinguen mayúsculas de minúsculas, por lo que Remove duplicates por sí solo conservaría ambas versiones.

Primero, aplique Capitalize Each Word para estandarizar las mayúsculas y minúsculas ("afghanistan" se convierte en "Afghanistan") y, después, Remove duplicates para que cada país aparezca una sola vez.`,incorrects_explanation:`• A: Reemplazar los campos vacíos no unifica los duplicados que difieren en mayúsculas y minúsculas.
• B: Clean quita los caracteres no imprimibles; no cambia las mayúsculas y minúsculas, por lo que "afghanistan" seguiría siendo diferente de "Afghanistan".
• D: Data category son metadatos que se usan para los mapas; no cambia los valores ni quita los duplicados.`,referencies:`Microsoft Learn – Remove duplicates (https://learn.microsoft.com/en-us/power-query/working-with-duplicates)
Microsoft Learn – Text.Proper (https://learn.microsoft.com/en-us/powerquery-m/text-proper)`},96:{question:`Está usando Performance analyzer para analizar el rendimiento de un objeto visual (visual) en un informe de Power BI.

Debe identificar la siguiente información del registro:

• El tiempo dedicado a recuperar datos de un origen
• El tiempo necesario para esperar a que se completen otros objetos visuales

¿Qué categorías de tareas debe revisar? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-96.png`,answers:{"El tiempo dedicado a recuperar datos del origen":{1:`DAX query`,2:`Evaluated parameters`,3:`Other`,4:`Visual display`},"El tiempo necesario para esperar a que se completen otros objetos visuales (visuals)":{1:`DAX query`,2:`Evaluated parameters`,3:`Other`,4:`Visual display`}}},answer:{"El tiempo dedicado a recuperar datos del origen":`1`,"El tiempo necesario para esperar a que se completen otros objetos visuales (visuals)":`3`},alert:``,explanation:`DAX query: el tiempo entre que el objeto visual (visual) envía la consulta y Analysis Services devuelve los resultados. Para los orígenes de DirectQuery, incluye el tiempo de espera hasta que el origen devuelve los datos.

Other: el tiempo que el objeto visual necesita para preparar consultas, esperar a que se completen otros objetos visuales o realizar otro procesamiento en segundo plano.

Visual display es el tiempo para representar el objeto visual en pantalla; Evaluated parameters está relacionado con los parámetros de campo (field parameters) y no se usa para ninguna de las dos mediciones.`,incorrects_explanation:``,referencies:`Microsoft Learn – Use Performance Analyzer to examine report element performance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-performance-analyzer)`},97:{question:`Tiene un modelo semántico (semantic model) que usa una conexión dinámica (live connection) a un modelo semántico del servicio Power BI.

Debe crear un informe de Power BI llamado RPT1 que solo use la conexión dinámica.

¿Qué tres componentes puede agregar a RPT1? Cada respuesta correcta presenta una solución completa.`,options:{type:`multiple`,answers:{A:`una medida (measure) de informe`,B:`una columna nueva`,C:`una tabla calculada (calculated table)`,D:`una columna calculada (calculated column)`,E:`una tabla nueva`}},answer:[`A`,`C`,`D`],alert:`Pregunta ambigua: con una conexión dinámica (live connection) pura solo se pueden agregar medidas (measures) de informe (y cálculos visuales); las tablas y columnas calculadas (calculated columns) requieren cambiar a DirectQuery (modelo compuesto (composite model)). Además, 'columna nueva' y 'columna calculada' son sinónimos (synonyms) en Power BI Desktop. Se mantiene la respuesta original A, C, D.`,explanation:`Con una conexión dinámica (live connection) pura a un modelo semántico de Power BI (Power BI semantic model), el autor del informe puede agregar medidas (measures) de nivel de informe (y cálculos visuales) sin cambiar el modelo remoto.

Para agregar otros objetos DAX, la conexión se cambia a DirectQuery para modelos semánticos de Power BI, lo que crea un modelo compuesto (composite model) local sobre el modelo remoto. En ese modelo local puede agregar tablas calculadas (calculated tables) y columnas calculadas (calculated columns) (las columnas calculadas en tablas remotas están limitadas; en tablas locales son totalmente compatibles).

Por lo tanto, la respuesta esperada son los tres artefactos DAX: medida de informe, tabla calculada y columna calculada.`,incorrects_explanation:`• B: Una "columna nueva" en el sentido de Power Query (agregar una columna en el esquema de origen) no es posible porque el esquema del modelo remoto no se puede editar desde el informe.
• E: Agregar una tabla nueva desde otro origen (por ejemplo, Enter data) convierte el informe en un modelo compuesto (composite model) en lugar de uno que solo usa la conexión dinámica (live connection).`,referencies:`Microsoft Learn – Report-level measures for live connections (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-report-lifecycle-datasets)
Microsoft Learn – Use DirectQuery for Power BI semantic models and Analysis Services (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-datasets-azure-analysis-services)`},98:{question:`Tiene un inquilino de Fabric (Fabric tenant) que hospeda los modelos semánticos (semantic models) que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-98-1.png

Tiene los siguientes requisitos:

• Se debe impedir la exportación de informes que contengan información de identificación personal (PII).
• Los datos usados para decisiones financieras deben revisarse y aprobarse antes de su uso.

Para cada una de las siguientes afirmaciones, seleccione Sí si la afirmación es verdadera. De lo contrario, seleccione No.

NOTA: Cada selección correcta vale un punto.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-98-2.png`,answers:{1:`El modelo semántico (semantic model) Sales requiere una etiqueta de confidencialidad (sensitivity label).`,2:`El modelo semántico (semantic model) Operations requiere una etiqueta de confidencialidad (sensitivity label) y debe estar certificado.`,3:`El modelo semántico (semantic model) Finance requiere una etiqueta de confidencialidad (sensitivity label) y debe estar certificado.`}},answer:{1:!0,2:!1,3:!0},alert:`La necesidad de una etiqueta de confidencialidad (sensitivity label) para el modelo Finance no se deduce directamente de los requisitos (solo la certificación); se mantiene Sí porque es la respuesta más defendible para datos financieros confidenciales.`,explanation:`Sales: contiene datos salariales de los empleados (PII). Impedir la exportación se consigue con una etiqueta de confidencialidad (sensitivity label) de Microsoft Purview (con una configuración de protección que bloquee la exportación), por lo que requiere una etiqueta. También se usa para calcular bonificaciones, pero la afirmación solo pregunta por la etiqueta: Sí.

Operations: los datos de sensores ambientales no son PII ni se usan para decisiones financieras, por lo que no se aplica ninguno de los dos requisitos: No.

Finance: los datos de transacciones financieras se usan para la planificación presupuestaria y los informes para el consejo de administración (decisiones financieras), por lo que debe estar certificado, lo que representa la revisión y la aprobación por parte de revisores autorizados. Al ser datos financieros confidenciales, también debe llevar una etiqueta de confidencialidad: Sí.`,incorrects_explanation:``,referencies:`Microsoft Learn – Sensitivity labels in Power BI (https://learn.microsoft.com/en-us/power-bi/enterprise/service-security-sensitivity-label-overview)
Microsoft Learn – Endorse your content (https://learn.microsoft.com/en-us/fabric/fundamentals/endorsement-promote-certify)`},99:{question:`Tiene un modelo semántico (semantic model) llamado Model1. Tiene un informe de Power BI llamado RPT1 que está conectado a Model1. RPT1 contiene un objeto visual (visual) de tabla llamado Table1 que muestra los resultados de varias medidas (measures).

Descubre que la consulta DAX de Table1 se ejecuta con lentitud.

Debe identificar qué medida está ralentizando el rendimiento de la consulta.

¿Qué debe usar?`,options:{type:`single`,answers:{A:`DAX query view`,B:`Power Query Editor`,C:`Model view`,D:`Performance analyzer`}},answer:`D`,alert:``,explanation:`Performance analyzer registra, para cada objeto visual (visual), la duración de la consulta DAX, la presentación visual y otras tareas. Puede capturar la consulta de Table1, copiarla y probar las medidas (measures) (por ejemplo, quitándolas una a una del objeto visual o analizando la consulta copiada) para aislar la medida lenta.

Es la herramienta de Power BI Desktop diseñada para diagnosticar el rendimiento de los objetos visuales de los informes.`,incorrects_explanation:`• A: DAX query view sirve para escribir y ejecutar consultas DAX; no registra el rendimiento de los objetos visuales (visuals) del informe.
• B: Power Query Editor se encarga de la ingesta y la transformación de datos, no del rendimiento de las consultas DAX.
• C: Model view administra tablas, relaciones y propiedades; no tiene diagnósticos de rendimiento.`,referencies:`Microsoft Learn – Use Performance Analyzer to examine report element performance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-performance-analyzer)`},100:{question:`Usa Power Query Editor para ingerir datos en Power BI Desktop. El conjunto de datos (dataset) total contiene 250,000 filas. Todas las filas coinciden con el formato de los datos que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-100.png

Debe optimizar el tamaño del modelo de datos de la tabla.

¿Qué tipo de datos debe usar para la columna Value y la columna Datetime? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{Value:{1:`Decimal number`,2:`Fixed decimal number`,3:`Percentage`,4:`Whole number`},Datetime:{1:`Date`,2:`Date/time/timezone`,3:`Datetime`,4:`Time`}}},answer:{Value:`4`,Datetime:`1`},alert:``,explanation:`Value: todos los valores tienen una parte fraccionaria igual a cero (78000.00, 85000.00, 17000.00), por lo que Whole number los almacena sin precisión innecesaria y es el que mejor se comprime.

Datetime: todos los componentes de hora son 00:00:00, por lo que la parte de la hora no aporta información. Convertir a Date conserva la parte útil y reduce el almacenamiento. Time descartaría la fecha y perdería información.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Data types in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-types)`},101:{question:`Tiene un modelo semántico (semantic model) que contiene dos tablas llamadas Sales y Date. La tabla Sales se relaciona con la tabla Date mediante una relación de varios a uno (many-to-one). La tabla Sales contiene las siguientes columnas:

• Date
• Product
• SalesAmount

Debe crear una medida (measure) DAX para un total de ventas móvil de 31 días que devuelva el importe total de ventas de una fecha seleccionada y de los 30 días anteriores.

¿Qué expresión DAX debe usar?`,options:{type:`single`,answers:{A:`CALCULATE(SUM(Sales[SalesAmount]), DATESBETWEEN('Date'[Date], MAX('Date'[Date]) - 30, MAX('Date'[Date])))`,B:`CALCULATE(SUM(Sales[SalesAmount]), DATEADD('Date'[Date], -30, DAY))`,C:`CALCULATE(SUM(Sales[SalesAmount]), DISTINCTCOUNT('Date'[Date]) = 31)`,D:`CALCULATE(SUM(Sales[SalesAmount]), DATESMTD('Date'[Date]))`}},answer:`A`,alert:`El texto de las opciones estaba dañado en el PDF: la opción A decía '-36' (restaurado a '-30', coherente con la ventana de 31 días), la opción B estaba truncada (reconstruida con DATEADD según la explicación original) y 'DATESHTD' se ha interpretado como DATESMTD.`,explanation:`DATESBETWEEN devuelve un conjunto contiguo de fechas entre una fecha de inicio y una fecha de finalización (inclusive). Con la fecha de finalización MAX('Date'[Date]) (la fecha seleccionada) y la fecha de inicio 30 días antes, la ventana contiene 31 días, y CALCULATE suma las ventas de esa ventana.

Rolling 31 Days =
CALCULATE (
    SUM ( Sales[SalesAmount] ),
    DATESBETWEEN (
        'Date'[Date],
        MAX ( 'Date'[Date] ) - 30,
        MAX ( 'Date'[Date] )
    )
)`,incorrects_explanation:`• B: DATEADD desplaza las fechas actuales un intervalo; no devuelve un rango de 31 días que termine en la fecha seleccionada.
• C: DISTINCTCOUNT(...) = 31 no es un filtro válido que defina una ventana de fechas.
• D: DATESMTD devuelve las fechas del mes hasta la fecha, no un período móvil de 31 días.`,referencies:`Microsoft Learn – DATESBETWEEN function (DAX) (https://learn.microsoft.com/en-us/dax/datesbetween-function-dax)
Microsoft Learn – DATEADD function (DAX) (https://learn.microsoft.com/en-us/dax/dateadd-function-dax)`},102:{question:`Tiene un modelo semántico (semantic model) que contiene una tabla llamada Employees. La tabla contiene las siguientes columnas:

• Employee ID
• First Name
• Last Name
• Department
• Salary

Cada empleado se identifica de forma única mediante Employee ID.

Debe crear una medida (measure) DAX que calcule el salario medio de todos los empleados del departamento de ventas.

¿Qué expresión DAX debe usar?`,options:{type:`single`,answers:{A:`AVERAGE('Employees'[Salary])`,B:`CALCULATE(AVERAGE('Employees'[Salary]), 'Employees'[Department] = "Sales")`,C:`DISTINCTCOUNT('Employees'[Salary])`,D:`CALCULATE(DISTINCTCOUNT('Employees'[Salary]), 'Employees'[Department] = "Sales")`}},answer:`B`,alert:``,explanation:`AVERAGE('Employees'[Salary]) calcula el salario medio, y el argumento de filtro booleano 'Employees'[Department] = "Sales" hace que CALCULATE lo evalúe solo para las filas del departamento Sales (reemplazando cualquier filtro existente en Department).`,incorrects_explanation:`• A: Calcula la media del salario de todos los empleados del contexto de filtro (filter context) actual, no solo de Sales.
• C: Cuenta los valores de salario distintos; no calcula una media.
• D: Cuenta los valores de salario distintos en Sales; sigue sin ser una media.`,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – AVERAGE function (DAX) (https://learn.microsoft.com/en-us/dax/average-function-dax)`},103:{question:`Está conectando un modelo semántico de Power BI (Power BI semantic model) a un almacenamiento de datos (data warehouse) empresarial de gran tamaño que contiene 500 millones de filas de datos transaccionales. El negocio requiere análisis casi en tiempo real con tiempos de respuesta de las consultas inferiores a un segundo, pero el departamento de TI quiere minimizar la carga en el servidor de bases de datos durante las horas punta.

Después de evaluar el volumen de datos y los requisitos de actualización (refresh), debe recomendar un modo de almacenamiento (storage mode).

¿Qué modo de almacenamiento debe implementar?`,options:{type:`single`,answers:{A:`Modo Import, configurado con actualización incremental (incremental refresh) para cargar solo los 30 días de datos más recientes`,B:`Modo DirectQuery para garantizar que cada consulta llegue a la base de datos activa`,C:`Modo Direct Lake para lograr la latencia más baja sin materializar los datos en Power BI`,D:`Modo Dual, que combina DirectQuery con una caché local para las columnas a las que se accede con frecuencia`}},answer:`A`,alert:`La redacción de la opción A es imprecisa (la actualización incremental (incremental refresh) conserva el historial y solo actualiza el período reciente), pero es la opción más defendible.`,explanation:`El modo Import almacena los datos en caché en el motor VertiPaq, que ofrece las respuestas a consultas más rápidas (inferiores a un segundo) y no envía las consultas de los informes al almacenamiento de datos. La actualización incremental (incremental refresh) conserva las particiones (partitions) históricas y actualiza solo el período más reciente, lo que mantiene breves las actualizaciones y baja la carga en el origen, y las actualizaciones se pueden programar fuera de las horas punta.

Si se requirieran datos en tiempo real de verdad, la actualización incremental se puede ampliar con una partición (partition) de DirectQuery (tabla híbrida), pero, entre las opciones, Import con actualización incremental es la que mejor equilibra el rendimiento y la carga en el origen.`,incorrects_explanation:`• B: DirectQuery envía cada consulta de los objetos visuales (visuals) al almacenamiento de datos, lo que aumenta la carga durante las horas punta y normalmente no logra un rendimiento inferior a un segundo con 500 millones de filas.
• C: Direct Lake requiere que los datos estén almacenados como tablas Delta en OneLake (Fabric); aquí el origen es un almacenamiento de datos (data warehouse) empresarial existente.
• D: Dual es una configuración por tabla (normalmente para dimensiones) que permite que una tabla actúe como Import o DirectQuery; no es una caché de nivel de columna y no cumple por sí sola los requisitos de una tabla de hechos (fact table) grande.`,referencies:`Microsoft Learn – Incremental refresh and real-time data for semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview)
Microsoft Learn – Semantic model modes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand)`},104:{question:`Durante la generación de perfiles de datos (data profiling) en Power Query, observa que una columna de identificador de cliente contiene aproximadamente un 8% de valores null dispersos por todo el conjunto de datos (dataset). Además, algunas filas tienen los identificadores de cliente almacenados como cadenas de texto como "CUST-001", mientras que otras los tienen almacenados como valores numéricos puros como "123".

Antes de poder usar esta columna como clave externa (foreign key) para combinarla con una tabla de dimensiones (dimension table) de clientes, debe resolver estas incoherencias.

¿Qué pasos debe seguir? (Seleccione todas las opciones que correspondan.)`,options:{type:`multiple`,answers:{A:`Quitar todas las filas con identificadores de cliente null para garantizar la integridad de los datos.`,B:`Crear una columna personalizada (custom column) que estandarice todos los identificadores de cliente en un formato coherente antes de establecer relaciones.`,C:`Cambiar el tipo de datos a texto y usar relleno (padding) o concatenación para normalizar el formato en todos los valores.`,D:`Conservar los valores null y crear una categoría 'Unknown Customer' independiente en la tabla de dimensiones (dimension table) para gestionarlos.`,E:`Dividir la columna de identificador de cliente en dos columnas independientes: una para los identificadores numéricos y otra para los identificadores con prefijo de texto.`}},answer:[`B`,`C`,`D`],alert:`El original indicaba A, B, C. Quitar el 8% de las filas con una clave null pierde transacciones reales y distorsiona los totales; la práctica recomendada (y la que respeta la integridad de los datos) es conservarlas y asignarlas a un miembro 'Unknown Customer' (D). Por lo tanto, la respuesta es B, C, D.`,explanation:`Los valores de clave deben usar un único formato y tipo de datos coherentes para coincidir con la dimensión de clientes: convierta la columna en texto y normalice los valores (por ejemplo, "123" en "CUST-123" o, con relleno, "CUST-0123"), normalmente en una columna personalizada (custom column) que se convierte en la clave externa (foreign key).

Las claves null representan transacciones reales (aproximadamente el 8% de los datos). Eliminarlas haría que se perdieran importes de ventas y produciría totales erróneos. La práctica recomendada es conservar las filas y asignar las claves que faltan a un miembro 'Unknown Customer' de la dimensión (reemplazando null por la clave del miembro desconocido), de modo que la relación siga siendo válida y los totales sigan siendo correctos.`,incorrects_explanation:`• A: Quitar el 8% de las filas de hechos descarta transacciones válidas y hace que los totales sean incorrectos; las relaciones de Power BI toleran claves en blanco, y un miembro Unknown es la mejor práctica.
• E: Dividir los identificadores en dos columnas no crea una única clave coherente y complica la relación.`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
Microsoft Learn – Data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},105:{question:`Su organización tiene un modelo semántico de Power BI (Power BI semantic model) que usan varios departamentos. El equipo de Finance debe ver solo los datos de la región North America, mientras que el equipo de Marketing debe ver solo los datos de la región EMEA. Ambos equipos usan la misma tabla de hechos (fact table) subyacente.

Ya ha creado las dimensiones necesarias y ha establecido correctamente la cardinalidad de las relaciones.

¿Qué debe implementar para aplicar este requisito de seguridad?`,options:{type:`single`,answers:{A:`Aplicar roles de seguridad de nivel de fila (row-level security, RLS) mediante un filtro DAX en la tabla Geography y, a continuación, asignar los usuarios de Finance a un rol y los usuarios de Marketing a otro rol.`,B:`Crear modelos semánticos (semantic models) independientes para cada departamento con el fin de separar físicamente los datos e impedir el acceso no autorizado.`,C:`Usar Power Query para filtrar la tabla Geography antes de cargar los datos en el modelo, quitando las filas que no pertenezcan a cada departamento.`,D:`Aplicar seguridad de nivel de columna (column-level security) para ocultar la columna Region a los usuarios no autorizados y confiar en el acceso basado en roles al área de trabajo (workspace).`}},answer:`A`,alert:``,explanation:`La seguridad de nivel de fila (row-level security) restringe qué filas puede ver cada usuario dentro de un único modelo semántico (semantic model). Cree un rol por departamento con un filtro DAX en la tabla Geography (por ejemplo, [Region] = "North America" para Finance y [Region] = "EMEA" para Marketing) y asigne usuarios o grupos a los roles en el servicio Power BI. El filtro se propaga de la dimensión a la tabla de hechos (fact table) a través de las relaciones.`,incorrects_explanation:`• B: Los modelos independientes duplican los datos y el mantenimiento y anulan el propósito de un modelo compartido.
• C: Filtrar en Power Query quita los datos para todos; no puede proporcionar vistas diferentes a distintos usuarios.
• D: La seguridad de nivel de objeto/columna oculta columnas, no filas, por lo que los usuarios seguirían viendo los datos de todas las regiones.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)`},106:{question:`Ha creado un informe de Power BI con varios objetos visuales (visuals): un gráfico de líneas (line chart) que muestra las tendencias de ingresos mensuales, una tabla que muestra los detalles de las transacciones por cliente y un gráfico de columnas agrupadas (clustered column chart) que compara el rendimiento regional.

Los usuarios informan de que, cuando hacen clic en una región del gráfico de columnas, el gráfico de líneas se actualiza (filtrando correctamente por esa región), pero la tabla de detalles de las transacciones también se filtra de forma inesperada y queda casi vacía. La tabla debe permanecer sin filtrar por región para mostrar todas las transacciones de los clientes independientemente de la región.

¿Qué cambio de configuración debe realizar para resolver este problema?`,options:{type:`single`,answers:{A:`Editar la interacción entre el gráfico de columnas agrupadas (clustered column chart) y la tabla de detalles de las transacciones para establecerla en 'None', de modo que la tabla no se vea afectada por la selección del gráfico de columnas.`,B:`Volver a crear la tabla de detalles de las transacciones como un objeto visual (visual) independiente que use un origen de datos (data source) diferente para evitar el filtrado cruzado.`,C:`Mover la tabla de detalles de transacciones a otra página del informe para que quede aislada del comportamiento de filtrado del gráfico de columnas (column chart).`,D:`Agregar una segmentación de datos (slicer) que permita a los usuarios invalidar manualmente los filtros aplicados por la selección del gráfico de columnas (column chart).`}},answer:`A`,alert:``,explanation:`Con Format > Edit interactions, seleccione el gráfico de columnas (column chart) y establezca en None la interacción sobre el objeto visual (visual) de tabla. El gráfico de columnas sigue filtrando entonces el gráfico de líneas (line chart), pero ya no afecta a la tabla.`,incorrects_explanation:`• B: Usar un origen de datos (data source) diferente agrega complejidad y duplica datos para una simple configuración de interacción.
• C: Mover la tabla a otra página empeora el diseño del informe y la experiencia del usuario.
• D: Una segmentación de datos (slicer) no impide que el gráfico de columnas (column chart) filtre de forma cruzada la tabla.`,referencies:`Microsoft Learn – Change how visuals interact in a Power BI report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-visual-interactions)`},107:{question:`Está diseñando un modelo de datos para una organización minorista internacional. La tabla de hechos (fact table) contiene transacciones de ventas diarias y debe crear un análisis basado en el tiempo que muestre las ventas del año hasta la fecha (YTD), las ventas del mes hasta la fecha (MTD) y comparaciones con el mismo período del año anterior (PY).

La organización opera en varias zonas horarias y con varios calendarios fiscales, por lo que un enfoque de año natural estándar es insuficiente.

¿Cuál es el mejor enfoque para admitir estos requisitos de inteligencia de tiempo (time intelligence)?`,options:{type:`single`,answers:{A:`Crear una tabla de fechas (date table) personalizada con columnas para el año fiscal, el mes fiscal y las fechas correspondientes del año anterior, y luego usar CALCULATE con DATESBETWEEN para crear medidas (measures) de inteligencia de tiempo (time intelligence).`,B:`Usar la función DATEADD directamente en las medidas (measures) para calcular los valores del año anterior sin crear una tabla de fechas (date table) dedicada.`,C:`Agregar a la tabla de hechos (fact table) columnas calculadas (calculated columns) que calculen los valores YTD y MTD durante la carga.`,D:`Confiar en las características automáticas de inteligencia de tiempo (time intelligence) de Power BI y establecer la columna de fecha con el tipo de datos 'Date'.`}},answer:`A`,alert:``,explanation:`Una tabla de fechas (date table) dedicada (personalizada), marcada como tabla de fechas, ofrece control total sobre los años fiscales, los meses fiscales y la asignación de los períodos del año anterior. Las medidas (measures) creadas con CALCULATE y filtros de intervalo de fechas (como DATESBETWEEN, o funciones como DATESYTD con un cierre de año fiscal) pueden entonces calcular correctamente el YTD fiscal, el MTD y las comparaciones con el año anterior.`,incorrects_explanation:`• B: Las funciones de inteligencia de tiempo (time intelligence) como DATEADD requieren una columna de fechas contigua adecuada (idealmente, una tabla de fechas (date table) marcada) y no controlan por sí solas los períodos fiscales personalizados.
• C: Los valores YTD/MTD dependen del contexto de filtro (filter context) del usuario; las columnas precalculadas en la tabla de hechos (fact table) no pueden responder a las segmentaciones de datos (slicers) y sobrecargan el modelo.
• D: Auto date/time solo crea tablas ocultas de año natural; no admite calendarios fiscales y no se recomienda para modelos empresariales.`,referencies:`Microsoft Learn – Create date tables in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables)
Microsoft Learn – Set and use date tables in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-date-tables)`},108:{question:`Ha publicado un informe de Power BI en un área de trabajo (workspace) y lo ha certificado como estándar de referencia de la empresa. Poco después de la publicación, se descubre un problema de calidad de datos en el modelo semántico (semantic model) subyacente. El problema afecta a una medida (measure) de ingresos crítica y debe actualizar y volver a publicar el modelo de inmediato.

Después de volver a publicar el modelo semántico corregido, descubre que los objetos visuales (visuals) del informe están actualizados, pero varios informes creados por otros miembros del equipo que hacen referencia a este modelo semántico parecen mostrar datos obsoletos.

¿Qué acciones debe realizar para garantizar que todos los informes descendentes reflejen los datos corregidos? (Seleccione todas las que correspondan).`,options:{type:`multiple`,answers:{A:`Aconsejar a los miembros del equipo que actualicen manualmente sus informes y borren la memoria caché del explorador para forzar una recarga de los datos.`,B:`Comprobar la programación de actualización (refresh) del modelo semántico (semantic model) y desencadenar una actualización manual si la actualización programada (scheduled refresh) aún no se ha ejecutado.`,C:`Comprobar que publicó el modelo con el mismo nombre y en la misma área de trabajo (workspace) para que se conserven las relaciones entre el informe y el modelo.`,D:`Crear una nueva versión del modelo semántico (semantic model) con un nombre diferente y actualizar todos los informes descendentes para que apunten al nuevo modelo.`,E:`Quitar y volver a certificar el informe para forzar a Power BI a ejecutar de nuevo todas las consultas y recuperar datos recientes.`}},answer:[`A`,`B`,`C`],alert:`Pregunta de escenario imprecisa: la corrección de una medida (measure) se aplica volviendo a publicar el modelo con el mismo nombre, sin necesidad de una actualización (refresh) de datos. Se mantiene A, B, C como la respuesta más defendible.`,explanation:`Volver a publicar un modelo semántico (semantic model) con el mismo nombre en la misma área de trabajo (workspace) reemplaza el modelo existente, por lo que todos los informes enlazados a él usan automáticamente la definición corregida. Si se publicó con un nombre diferente o en otra área de trabajo, se creó un modelo nuevo y los demás informes siguen apuntando al antiguo, lo que explica los datos obsoletos.

Los informes también pueden mostrar resultados visuales almacenados en caché hasta que se actualizan en el explorador y, si los propios datos deben actualizarse desde el origen, se requiere una actualización (refresh) del modelo semántico (manual o programada).`,incorrects_explanation:`• D: Publicar con un nombre nuevo rompe los enlaces existentes y obliga a volver a enlazar cada informe, lo que agrega trabajo innecesario.
• E: La aprobación (endorsement) (certificación) no tiene ningún efecto sobre la ejecución de consultas ni la actualización (refresh) de datos.`,referencies:`Microsoft Learn – Publish semantic models and reports from Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-upload-desktop-files)
Microsoft Learn – Data refresh in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)`},109:{question:`Su organización ha creado un modelo semántico (semantic model) en Power BI con el modo Import para analizar datos de ventas de una base de datos de SQL Server. Los usuarios informan de que los tiempos de actualización (refresh) están aumentando y debe optimizar el rendimiento sin perder la capacidad de realizar cálculos complejos y usar todos los tipos de objetos visuales (visuals).

Está evaluando si debe cambiar al modo DirectQuery o Direct Lake.

¿Qué combinación de factores debe guiar su decisión de pasar a Direct Lake en lugar de mantener el modo Import?`,options:{type:`single`,answers:{A:`Direct Lake ofrece tiempos de actualización (refresh) más rápidos, elimina las copias de datos redundantes y mantiene la compatibilidad total con todos los tipos de objetos visuales (visuals) y cálculos DAX.`,B:`Direct Lake permite evitar los requisitos de capacidad (capacity) Power BI Premium y proporciona mejor rendimiento que Import en todos los escenarios.`,C:`Direct Lake es preferible porque no requiere transformación de datos y controla automáticamente todos los problemas de calidad de datos del sistema de origen.`,D:`Direct Lake debe elegirse solo si el origen es un archivo de Excel, ya que está optimizado exclusivamente para orígenes de datos (data sources) de Excel.`,E:`Direct Lake elimina la necesidad de una puerta de enlace (gateway) y funciona con todas las instancias locales de SQL Server sin configuración.`}},answer:`A`,alert:`La opción A es la más defendible, aunque 'compatibilidad total con todos los cálculos DAX' es una simplificación: Direct Lake no admite columnas calculadas (calculated columns) en tablas de Direct Lake y requiere que los datos estén en OneLake y capacidad (capacity) de Fabric.`,explanation:`Direct Lake lee las tablas Delta de OneLake directamente en el motor VertiPaq. Una "actualización (refresh)" es solo una operación de metadatos (framing), por lo que no hay una importación de datos larga ni una segunda copia de los datos en el modelo, y el rendimiento de las consultas es cercano al del modo Import, con compatibilidad con medidas (measures) DAX y todos los objetos visuales (visuals).

Tenga en cuenta que Direct Lake requiere que los datos estén en un lakehouse o warehouse de Fabric (por lo que los datos de SQL Server deben llevarse primero a OneLake) y una capacidad (capacity) Fabric/Premium, y tiene algunas limitaciones de modelado (por ejemplo, no se admiten columnas calculadas (calculated columns) en tablas de Direct Lake). Entre las opciones, A es la única que describe ventajas reales.`,incorrects_explanation:`• B: Direct Lake requiere una capacidad (capacity) Fabric (o Premium) y no es más rápido que Import en todos los escenarios.
• C: Los datos todavía deben prepararse y transformarse en tablas Delta; Direct Lake no corrige los problemas de calidad de datos.
• D: Direct Lake funciona con tablas Delta en OneLake, no con archivos de Excel.
• E: Direct Lake no se conecta a SQL Server local; los datos deben ingerirse primero en OneLake (por ejemplo, con una canalización (pipeline), un flujo de datos (dataflow) o la creación de reflejo).`,referencies:`Microsoft Learn – Direct Lake overview (https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview)`},110:{question:`Está generando perfiles de los datos de un sistema de transacciones financieras y descubre que una columna denominada 'TransactionAmount' contiene una mezcla de valores numéricos, algunas entradas de texto como 'N/A' y 'PENDING', y aproximadamente un 8% de valores nulos. Al investigar más a fondo, observa que las entradas 'N/A' y 'PENDING' aparecen cuando las transacciones aún se están procesando o no han superado la validación.

¿Qué enfoque debe adoptar para controlar estos problemas de calidad de datos durante la fase de limpieza y transformación?`,options:{type:`single`,answers:{A:`Reemplazar todos los valores 'N/A' y 'PENDING' por 0 y eliminar las filas con valores nulos para mantener la coherencia numérica.`,B:`Crear una columna personalizada (custom column) que marque las filas con valores 'N/A', 'PENDING' o nulos; a continuación, decidir si se excluyen, se imputan o se controlan por separado según los requisitos del análisis.`,C:`Dejar todos los valores tal como están y aplicar formato en la capa de informes para ocultar las entradas no numéricas a los usuarios finales.`,D:`Convertir toda la columna al tipo de datos de texto para dar cabida a todos los valores y luego transformarla en fórmulas DAX durante el cálculo.`,E:`Combinar (merge) esta columna con otra columna de transacciones para diluir los valores no válidos y evitar que sesguen los datos.`}},answer:`B`,alert:``,explanation:`'N/A' y 'PENDING' tienen significado empresarial (estado de la transacción). Marcarlos en una columna independiente conserva esa información, permite convertir la columna de importe a un tipo numérico (los valores marcados pasan a ser nulos) y permite decidir, según los requisitos, si se excluyen, se imputan o se analizan por separado esas transacciones.`,incorrects_explanation:`• A: Reemplazar por 0 y eliminar filas distorsiona los promedios y los recuentos, y pierde información sobre las transacciones pendientes o con errores.
• C: El formato en el informe no corrige los datos; la columna no se puede agregar como número.
• D: Una columna de texto no se puede sumar; trasladar las conversiones a DAX es ineficiente y propenso a errores.
• E: Combinar columnas no aborda el problema y daña los datos.`,referencies:`Microsoft Learn – Data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)
Microsoft Learn – Add a conditional column (https://learn.microsoft.com/en-us/power-query/add-conditional-column)`},111:{question:`Está diseñando un modelo de datos para una solución de análisis minorista con tres tablas: Transactions (tabla de hechos (fact table) con importes de ventas y fechas), Products (dimensión con nombres de productos y categorías) y Calendar (una tabla de fechas (date table) personalizada con atributos de año fiscal y día de la semana).

Debe establecer relaciones para que los usuarios puedan analizar las ventas por categoría de producto y trimestre fiscal.

¿Qué configuraciones de relaciones son necesarias para permitir este análisis de forma eficaz? (Elija todas las que correspondan).`,options:{type:`multiple`,answers:{A:`Crear una relación de uno a varios (one-to-many) entre Products y Transactions en ProductID, con la dirección del filtro cruzado (cross-filter direction) establecida en única.`,B:`Crear una relación de uno a varios (one-to-many) entre Calendar y Transactions en las columnas de fecha, con la dirección del filtro cruzado (cross-filter direction) establecida en ambas.`,C:`Crear una relación de varios a varios (many-to-many) entre Products y Calendar para permitir el filtrado directo entre categorías y períodos fiscales.`,D:`Asegurarse de que la tabla Calendar esté marcada como tabla de fechas (date table) en el modelo para que las funciones de inteligencia de tiempo (time intelligence) reconozcan las relaciones entre períodos fiscales.`,E:`Crear relaciones independientes de uno a uno (one-to-one) para cada trimestre fiscal a fin de permitir un filtrado granular en períodos de tiempo específicos.`}},answer:[`A`,`B`,`D`],alert:`La opción B propone el filtrado bidireccional (bidirectional), que no es necesario ni recomendable (la propia explicación original lo dice). Se mantiene A, B, D porque B es la única opción que crea la relación necesaria entre Calendar y Transactions.`,explanation:`Un esquema en estrella (star schema) necesita una relación de uno a varios (one-to-many) desde cada dimensión a la tabla de hechos (fact table): Products a Transactions (en ProductID) y Calendar a Transactions (en la columna de fecha). Estas dos relaciones permiten a los usuarios segmentar las ventas por categoría de producto y trimestre fiscal.

Marcar Calendar como tabla de fechas (date table) hace que las funciones de inteligencia de tiempo (time intelligence) funcionen de forma confiable con el calendario personalizado.

Tenga en cuenta que el procedimiento recomendado para la relación de Calendar es una dirección única del filtro cruzado (cross-filter); el filtrado bidireccional (bidirectional) no es necesario para este análisis, pero B es la única opción que crea la relación necesaria Calendar–Transactions.`,incorrects_explanation:`• C: Las dimensiones no deben relacionarse directamente entre sí; una relación de varios a varios (many-to-many) entre Products y Calendar crea rutas de filtro ambiguas.
• E: Una sola relación con una tabla de fechas (date table) que tenga una columna de trimestre fiscal cubre todos los períodos; no es posible ni necesario tener relaciones independientes por trimestre.`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
Microsoft Learn – Bi-directional relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering)
Microsoft Learn – Set and use date tables in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-date-tables)`},112:{question:`Tiene los siguientes datos en Power Query (ilustración): la tabla tiene las columnas Month, MonthNumber y una columna por año (2019, 2020, 2021) que contiene los valores de ventas.

image/PL-300/PL-300-options-112-1.png

Debe crear un informe que cumpla los siguientes requisitos:

• Visualice el valor de Sales a lo largo de un período de años y meses
• Agregue una segmentación de datos (slicer) para el mes
• Agregue una segmentación de datos para el año

¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-112-2.png`,answers:{1:`Cambiar el nombre de la columna Attribute a Year y el de la columna Value a Sales.`,2:`Seleccionar las columnas 2019, 2020 y 2021.`,3:`Seleccionar Transpose.`,4:`Seleccionar las columnas Month y MonthNumber.`,5:`Seleccionar Unpivot other columns.`}},answer:[`4`,`5`,`1`],alert:``,explanation:`Los valores de año están almacenados como encabezados de columna (2019, 2020, 2021), por lo que no hay una columna Year que usar en una segmentación de datos (slicer) o un eje. Al anular la dinamización, esas columnas se convierten en filas.

Seleccione las columnas que se van a conservar (Month y MonthNumber) y elija Unpivot other columns. Power Query crea dos columnas, Attribute (el encabezado anterior, es decir, el año) y Value (el importe de ventas). Por último, cámbieles el nombre a Year y Sales. Además, Unpivot other columns es robusto cuando más adelante se agregan nuevas columnas de año.

Transpose intercambiaría por completo filas y columnas y no produce la forma requerida.`,incorrects_explanation:``,referencies:`Microsoft Learn – Unpivot columns (https://learn.microsoft.com/en-us/power-query/unpivot-column)`},113:{question:`Tiene el modelo de datos de Power BI que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-113-1.png

Para cada una de las siguientes afirmaciones, seleccione Sí si la afirmación es verdadera. De lo contrario, seleccione No.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-113-2.png`,answers:{1:`Quitar la columna LastUpdated de la tabla Sales reduce el tamaño del modelo y sigue permitiendo el análisis requerido.`,2:`Quitar la columna ProductID de la tabla Sales reduce el tamaño del modelo y sigue permitiendo el análisis requerido.`,3:`Quitar la columna ShipDate de la tabla Sales reduce el tamaño del modelo y sigue permitiendo el análisis requerido.`}},answer:{1:!0,2:!1,3:!0},alert:`El PDF no incluía la respuesta y la ilustración está recortada (no se ven los requisitos de análisis ni todas las columnas/relaciones). Se ha deducido Sí/No/Sí suponiendo que la relación con Date es por OrderDate y que no se necesita ningún análisis por fecha de envío.`,explanation:`LastUpdated (al igual que AuditID) es una columna técnica de auditoría que no se usa en relaciones ni en el análisis; quitarla reduce el tamaño del modelo: Sí.

ProductID es la clave de la relación entre Product y Sales; quitarla impediría analizar las ventas por atributos de producto como ProductCategory: No.

La tabla Date está relacionada con Sales mediante la fecha de pedido, por lo que ShipDate no se usa en ninguna relación. Si el análisis no requiere fechas de envío, quitarla reduce el tamaño del modelo (las columnas de fecha suelen tener una cardinalidad alta): Sí.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},114:{question:`Usa Power Query Editor para obtener una vista previa de los datos que se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-114.png

Los nombres reales de las columnas (metric_order, metric, actual, goal) están en la fila 3; las filas 1 y 2 están vacías.

Para responder, seleccione las opciones adecuadas en el área de respuesta.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Para configurar la consulta de modo que comience en la fila 3, seleccione [opción].":{1:`Keep top rows`,2:`Remove errors`,3:`Remove top rows`},"Para usar los valores de la fila 3 como nombres de columna, seleccione [opción].":{1:`Rename`,2:`Replace values`,3:`Use first row as headers`}}},answer:{"Para configurar la consulta de modo que comience en la fila 3, seleccione [opción].":`3`,"Para usar los valores de la fila 3 como nombres de columna, seleccione [opción].":`3`},alert:``,explanation:`Remove top rows (con 2 filas) elimina las dos filas vacías de la parte superior, de modo que la fila con los nombres de columna pasa a ser la primera. Keep top rows haría lo contrario y Remove errors solo quita las filas con valores de error.

A continuación, Use first row as headers promueve los valores de esa fila (metric_order, metric, actual, goal) a nombres de columna. Rename requeriría cambiar el nombre de cada columna manualmente y Replace values cambia el contenido de las celdas, no los encabezados.`,incorrects_explanation:``,referencies:`Microsoft Learn – Reduce rows (https://learn.microsoft.com/en-us/power-query/reduce-rows)
Microsoft Learn – Promote or demote column headers (https://learn.microsoft.com/en-us/power-query/table-promote-demote-headers)`},115:{question:`Tiene previsto crear un modelo semántico de Power BI (Power BI semantic model) denominado Model1 que contendrá datos de una base de datos de Azure SQL. Model1 tendrá las siguientes tablas.

image/PL-300/PL-300-options-115-1.png

Crea DimDate y DimProduct con el modo de almacenamiento (storage mode) Import.

Debe configurar el modo de almacenamiento de cada una de las tablas restantes. La solución debe cumplir los siguientes requisitos:

• Los datos de FactSales deben estar disponibles en un plazo de cinco minutos desde que estén disponibles en los datos de origen.
• El tiempo de respuesta de las consultas de los informes conectados al modelo debe minimizarse.

¿Qué modo de almacenamiento debe configurar para cada tabla? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{DimCustomer:{1:`DirectQuery`,2:`Dual`,3:`Import`},FactSales:{1:`DirectQuery`,2:`Dual`,3:`Import`},FactMarketingEmail:{1:`DirectQuery`,2:`Dual`,3:`Import`}},answer_image:`image/PL-300/PL-300-options-115-2.png`},answer:{DimCustomer:`2`,FactSales:`1`,FactMarketingEmail:`3`},alert:``,explanation:`FactSales: 500 millones de filas que cambian cada minuto y deben estar disponibles en un plazo de cinco minutos. Las actualizaciones (refreshes) de Import no pueden ejecutarse con esa frecuencia, por lo que la tabla debe usar DirectQuery.

DimCustomer: filtra tanto FactSales (DirectQuery) como FactMarketingEmail (Import). Dual permite que el motor la use como DirectQuery cuando se combina con FactSales (lo que evita relaciones limitadas y permite combinaciones (joins) nativas en el origen) y como Import cuando se consulta sola o con tablas Import, lo que minimiza el tiempo de respuesta.

FactMarketingEmail: es pequeña (10,000 filas) y cambia una vez al día, por lo que Import ofrece el mejor rendimiento de las consultas.`,incorrects_explanation:``,referencies:`Microsoft Learn – Manage storage mode in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode)
Microsoft Learn – Model relationships in Power BI Desktop (limited relationships) (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},116:{question:`Debe crear un modelo semántico (semantic model) en Power BI Desktop. La solución debe cumplir los siguientes requisitos:

• El modelo debe contener una tabla denominada Orders que tenga una fila por pedido. Cada fila contendrá el importe total por pedido.
• Los pedidos deben filtrarse por el valor de CustomerID seleccionado.
• Los usuarios deben seleccionar el valor de CustomerID de una lista.
• La lista de clientes debe proceder de un origen OData.

¿Qué tres objetos debe crear en Power Query Editor? Cada respuesta correcta presenta parte de la solución.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`una consulta Orders que tenga una sola columna que contenga una lista de clientes`,B:`un parámetro para CustomerID que use una consulta para rellenar los valores sugeridos`,C:`una consulta Orders que tenga un filtro en CustomerID`,D:`una consulta Customers que tenga una sola columna que contenga una lista de identificadores de cliente`,E:`una consulta Customers que tenga un filtro en CustomerID`,F:`un parámetro para CustomerID que use valores especificados manualmente para rellenar los valores sugeridos`}},answer:[`B`,`C`,`D`],alert:``,explanation:`Cree una consulta Customers a partir del origen OData que devuelva una sola columna de identificadores de cliente (convertida en una lista); esta lista proporciona los valores entre los que eligen los usuarios.

Cree un parámetro CustomerID cuya opción Suggested values esté establecida en Query y apunte a esa lista, para que los usuarios elijan el valor de la lista.

Por último, filtre la consulta Orders por CustomerID mediante el parámetro, de modo que la tabla Orders solo contenga los pedidos del cliente seleccionado.`,incorrects_explanation:`• A: La consulta Orders debe contener una fila por pedido con el importe total, no una lista de clientes.
• E: La lista de clientes debe contener todos los clientes entre los que se puede seleccionar; filtrarla por el parámetro sería circular.
• F: Los valores especificados manualmente no procederían del origen OData, como se requiere.`,referencies:`Microsoft Learn – Using parameters (https://learn.microsoft.com/en-us/power-query/power-query-query-parameters)`},117:{question:`Usa Power Query Editor para crear una consulta denominada Products. Products devuelve los resultados que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-117.png

ProductCategory | ProductIDList
Bikes | 1,2,3,5,7
Components | 4,6,8,10
Clothing | 9,11,12,13,14

Debe dar forma a los datos para mostrar una única combinación de ProductCategory y ProductID en cada fila.

¿Cómo debe configurar la columna ProductIDList? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"Split column":{1:`By delimiter`,2:`By positions`,3:`By number of characters`},"Advanced options":{1:`Establecer Split into en Columns.`,2:`Establecer Split into en Rows.`,3:`Establecer Quote character en None.`,4:`Establecer Number of columns to split into en 5.`}}},answer:{"Split column":`1`,"Advanced options":`2`},alert:``,explanation:`Los identificadores de producto son una lista separada por comas de longitud variable, por lo que la columna debe dividirse por el delimitador (delimiter) coma (las posiciones o el número de caracteres no funcionarían porque los identificadores tienen longitudes y cantidades diferentes).

Para obtener una combinación ProductCategory/ProductID por fila, establezca la opción avanzada Split into en Rows. Power Query crea entonces una fila por identificador y repite el valor de ProductCategory. Dividir en columnas (o en 5 columnas fijas) mantendría una fila por categoría y dejaría valores nulos en las categorías con menos identificadores.`,incorrects_explanation:``,referencies:`Microsoft Learn – Split columns by delimiter (https://learn.microsoft.com/en-us/power-query/split-columns-delimiter)`},118:{question:`Debe usar Power BI para crear un objeto visual (visual) que permita a los usuarios comparar el rendimiento de las ventas de cinco regiones de ventas en el mes actual.

¿Qué objeto visual debe usar?`,options:{type:`single`,answers:{A:`un gráfico de barras apiladas (stacked bar chart)`,B:`un gráfico de barras 100 % apiladas (100% stacked bar chart)`,C:`un gráfico de cascada (waterfall chart)`,D:`un gráfico de líneas (line chart)`}},answer:`A`,alert:``,explanation:`Comparar una medida (measure) entre un número reducido de categorías (cinco regiones) en un único período es una comparación categórica, que se muestra mejor con un gráfico de barras (bar chart). Con Region en el eje y Sales como valor, un gráfico de barras apiladas (stacked bar chart) muestra una barra por región, lo que facilita la comparación.`,incorrects_explanation:`• B: Un gráfico de barras 100 % apiladas (100% stacked bar chart) normaliza todas las barras al 100%, por lo que no se pueden comparar las ventas absolutas entre regiones.
• C: Un gráfico de cascada (waterfall chart) muestra cómo los cambios positivos y negativos se suman hasta un total acumulado, no una comparación en paralelo de categorías.
• D: Un gráfico de líneas (line chart) está diseñado para tendencias a lo largo del tiempo; un único mes no proporciona una serie temporal.`,referencies:`Microsoft Learn – Visualization types in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualizations-overview)`},119:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) que contiene una tabla denominada Item. La tabla Item contiene una columna denominada Quantity.

Debe crear una consulta DAX que cumpla los siguientes requisitos:

• La clasificación de los elementos debe calcularse según los valores de Quantity.
• NO se deben omitir posiciones de la clasificación si dos o más elementos tienen el mismo valor en Quantity.
• Si un elemento no está filtrado, el total de Quantity debe mostrar un valor en blanco.

¿Cómo debe completar la fórmula DAX? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.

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
)`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`CALCULATE`,2:`HASONEVALUE`,3:`SELECTEDVALUE`,4:`WINDOW`},"Box 2":{1:`DEFAULT`,2:`DENSE`,3:`FIRST`,4:`SKIP`}}},answer:{"Box 1":`2`,"Box 2":`2`},alert:``,explanation:`Box 1: HASONEVALUE('Item'[Item]) devuelve TRUE solo cuando hay exactamente un elemento en el contexto de filtro (filter context). En el nivel de total (elemento sin filtrar) devuelve FALSE, por lo que el IF devuelve BLANK, como se requiere. SELECTEDVALUE devuelve el nombre del elemento (texto), no una condición TRUE/FALSE, y CALCULATE/WINDOW no comprueban el contexto de filtro.

Box 2: el quinto argumento de RANKX controla los empates. DENSE asigna la siguiente posición inmediatamente después de un empate (1, 2, 2, 3), por lo que no se omite ningún valor de clasificación. SKIP (el valor predeterminado) produciría 1, 2, 2, 4.`,incorrects_explanation:``,referencies:`Microsoft Learn – RANKX function (DAX) (https://learn.microsoft.com/en-us/dax/rankx-function-dax)
Microsoft Learn – HASONEVALUE function (DAX) (https://learn.microsoft.com/en-us/dax/hasonevalue-function-dax)`},120:{question:`Tiene un área de trabajo de Fabric (Fabric workspace) denominada Workspace1 y un grupo denominado Group1.

Debe asegurarse de que los miembros de Group1 reciban una notificación cuando haya problemas en Workspace1. La solución debe seguir el principio de privilegio mínimo (principle of least privilege).

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Asignar a Group1 el rol Member en Workspace1.`,B:`Asignar a Group1 el rol Admin.`,C:`Actualizar la lista de contactos para incluir a Group1.`,D:`Asignar a Group1 el rol Contributor en Workspace1.`}},answer:`C`,alert:``,explanation:`Cada área de trabajo (workspace) tiene un ajuste Contact list (Workspace settings > General). Los usuarios y grupos de la lista de contactos reciben notificaciones sobre los problemas del área de trabajo, como los problemas con sus elementos.

Agregar Group1 a la lista de contactos notifica a sus miembros sin conceder ningún acceso al contenido del área de trabajo, lo que cumple el principio de privilegio mínimo (principle of least privilege).`,incorrects_explanation:`• A: El rol Member concede amplios permisos sobre el contenido y el uso compartido; no es necesario para las notificaciones.
• B: Admin es el rol con más privilegios del área de trabajo (workspace) e infringe el principio de privilegio mínimo.
• D: Contributor concede permiso para crear y editar contenido, lo que no es necesario para recibir notificaciones.`,referencies:`Microsoft Learn – Workspace settings – contact list (https://learn.microsoft.com/en-us/fabric/fundamentals/workspaces#workspace-settings)
Microsoft Learn – Roles in workspaces in Microsoft Fabric (https://learn.microsoft.com/en-us/fabric/fundamentals/roles-workspaces)`},121:{question:`Tiene un modelo semántico (semantic model) que se conecta a un origen de datos (data source) de streaming. El origen de datos se actualiza con frecuencia.

Debe crear un informe de Power BI que cumpla los siguientes requisitos:

• Admita análisis en tiempo real
• Minimice el impacto en el rendimiento del origen de datos
• Muestre los datos más recientes sin realizar una actualización (refresh) de datos

¿Qué modo de conectividad debe usar para el modelo semántico?`,options:{type:`single`,answers:{A:`modo push`,B:`modo Import`,C:`modo LiveConnect`,D:`modo DirectQuery`}},answer:`A`,alert:`El original indicaba D (DirectQuery). DirectQuery envía consultas al origen en cada interacción y, por tanto, no minimiza el impacto en el origen; el modo push (datos de streaming enviados a Power BI) muestra los datos en tiempo real sin actualización (refresh) ni carga en el origen.`,explanation:`Con un modelo semántico (semantic model) push, el origen de streaming inserta filas nuevas en Power BI mediante la REST API (o una herramienta de streaming). Los datos se almacenan en Power BI, por lo que los objetos visuales (visuals) y los iconos (tiles) del panel (dashboard) muestran los datos más recientes en tiempo real sin ninguna actualización programada (scheduled refresh).

Como las consultas de los informes se responden con los datos insertados y almacenados en Power BI, no se envían consultas al origen, lo que minimiza el impacto en el rendimiento del origen de datos (data source).`,incorrects_explanation:`• B: El modo Import muestra los datos solo hasta la última actualización (refresh), por lo que requiere actualizaciones para mostrar datos nuevos.
• C: La conexión dinámica (live connection) se conecta a un modelo de Analysis Services existente o a un modelo semántico (semantic model) publicado, no a un origen de streaming.
• D: DirectQuery muestra los datos actuales, pero cada interacción con un objeto visual (visual) envía consultas al origen, lo que aumenta la carga del origen de datos (data source) en lugar de minimizarla.`,referencies:`Microsoft Learn – Real-time streaming in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/service-real-time-streaming)`},122:{question:`Usa Power Query Editor para obtener una vista previa de los datos de una columna denominada Resource Location. Las estadísticas de columna y las distribuciones de valores de Resource Location aparecen como se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-122.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Hay [opción] valores que aparecen solo una vez en Resource Location.":{1:`0`,2:`13`,3:`2,863`},"El valor que aparece con más frecuencia es [opción].":{1:`EU North`,2:`Middle East And Africa`,3:`US East`,4:`ZA North`}}},answer:{"Hay [opción] valores que aparecen solo una vez en Resource Location.":`1`,"El valor que aparece con más frecuencia es [opción].":`3`},alert:``,explanation:`En las estadísticas de columna, Unique cuenta los valores que aparecen exactamente una vez, mientras que Distinct cuenta el número de valores diferentes. La ilustración muestra Distinct = 13, pero Unique = 0, por lo que ningún valor aparece solo una vez.

El gráfico de distribución de valores está ordenado por frecuencia y US East tiene, con diferencia, la barra más larga, por lo que es el valor más frecuente. EU North y ZA North son solo los valores Min y Max alfabéticos.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},123:{question:`Está creando un informe de Power BI mediante Power BI Desktop.

Debe incluir un objeto visual (visual) que identifique automáticamente tendencias y otra información útil. El objeto visual debe actualizarse en función de las selecciones en otros objetos visuales.

¿Qué tipo de objeto visual debe usar?`,options:{type:`single`,answers:{A:`elementos influyentes clave (key influencers)`,B:`árbol de descomposición (decomposition tree)`,C:`narración inteligente (smart narrative)`,D:`Q&A`}},answer:`C`,alert:``,explanation:`El objeto visual (visual) de narración inteligente (smart narrative) genera automáticamente un resumen de texto de los objetos visuales y los datos de la página, y resalta las conclusiones y tendencias clave. La narración es dinámica: se actualiza cuando los usuarios filtran de forma cruzada o seleccionan puntos de datos en otros objetos visuales.`,incorrects_explanation:`• A: Elementos influyentes clave (key influencers) explica qué factores impulsan una métrica específica; no resume las tendencias del informe.
• B: El árbol de descomposición (decomposition tree) permite a los usuarios explorar en profundidad una medida (measure) en distintas dimensiones; no escribe un resumen automático de las tendencias.
• D: Q&A responde a preguntas en lenguaje natural escritas por los usuarios; no identifica tendencias automáticamente.`,referencies:`Microsoft Learn – Create smart narrative summaries (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-smart-narrative)`},124:{question:`Tiene un área de trabajo (workspace) de Fabric. Debe crear dos informes que cumplan los siguientes requisitos:

• Report1: optimizado para la impresión y que pueda entregarse a los usuarios mediante una suscripción (subscription) de correo electrónico programada
• Report2: optimizado para la interactividad dinámica de los usuarios

¿Qué formato debe usar para cada informe? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-124.png`,answers:{Report1:{1:`Microsoft SQL Server Reporting Services (SSRS) (.rdlc)`,2:`Power BI (.pbix)`,3:`Power BI paginado (.rdl)`},Report2:{1:`Microsoft SQL Server Reporting Services (SSRS) (.rdlc)`,2:`Power BI (.pbix)`,3:`Power BI paginado (.rdl)`}}},answer:{Report1:`3`,Report2:`2`},alert:``,explanation:`Report1: los informes paginados (paginated reports) (.rdl), creados con Power BI Report Builder, tienen precisión de píxel y están diseñados para imprimirse o exportarse (PDF, Word, Excel). Pueden publicarse en un área de trabajo de Fabric (Fabric workspace) y entregarse mediante suscripciones (subscriptions) de correo electrónico programadas.

Report2: los informes de Power BI (.pbix) están optimizados para la exploración interactiva con segmentaciones de datos (slicers), filtro cruzado (cross-filtering), exploración en profundidad (drill-down) e información sobre herramientas (tooltip).

Los archivos de definición de informe de cliente de SSRS (.rdlc) los usa el control ReportViewer en aplicaciones personalizadas y no se pueden publicar en el servicio Power BI.`,incorrects_explanation:``,referencies:`Microsoft Learn – What are paginated reports in Power BI? (https://learn.microsoft.com/en-us/power-bi/paginated-reports/paginated-reports-report-builder-power-bi)
Microsoft Learn – When to use paginated reports in Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/report-paginated-or-power-bi)`},125:{question:`¿Qué tipo de dimensión representa Dim Address?`,options:{type:`single`,answers:{A:`dimensión realizadora de roles (role-playing dimension)`,B:`dimensión degenerada (degenerate dimension)`,C:`dimensión no deseada (junk dimension)`,D:`dimensión de variación lenta (slowly changing dimension, SCD) de Tipo 2`}},answer:`A`,alert:`El texto original de la pregunta no incluye la ilustración del modelo; se mantiene A (dimensión realizadora de roles (role-playing dimension), normalmente dirección de facturación y de envío) como la respuesta más probable.`,explanation:`Una dimensión realizadora de roles (role-playing dimension) es una única tabla de dimensiones (dimension table) que se relaciona varias veces con una tabla de hechos (fact table), y cada relación representa un rol diferente. Una dimensión de direcciones suele desempeñar varios roles, por ejemplo, dirección de facturación y dirección de envío, al igual que una dimensión de fechas desempeña los roles de fecha de pedido, fecha de envío y fecha de vencimiento.

En Power BI solo una de esas relaciones puede estar activa; las demás están inactivas y se activan con USERELATIONSHIP, o bien la dimensión se carga una vez por rol.`,incorrects_explanation:`• B: Una dimensión degenerada (degenerate dimension) es un atributo (como un número de pedido) almacenado directamente en la tabla de hechos (fact table) sin su propia tabla de dimensiones (dimension table).
• C: Una dimensión no deseada (junk dimension) agrupa en una sola tabla marcas e indicadores no relacionados de baja cardinalidad.
• D: Una SCD de Tipo 2 conserva el historial agregando filas nuevas cuando cambian los valores de los atributos; nada en la pregunta indica un historial con versiones.`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},126:{question:`Tiene un modelo semántico (semantic model) denominado Model1 que se usará para dar soporte a informes que se ven en el servicio Power BI. Model1 contiene datos de los siguientes orígenes:

• Una base de datos de Azure SQL a la que solo se puede acceder mediante un punto de conexión (endpoint) privado
• Un archivo de Microsoft Excel almacenado en Microsoft SharePoint Online
• Una base de datos de Microsoft SQL Server en un centro de datos privado

Debe publicar Model1 y programar el modelo para que se actualice 12 veces al día.

¿Cuántos orígenes de datos (data sources) requieren una puerta de enlace de datos (data gateway) y qué modo de licencia (license mode) necesitará el área de trabajo (workspace) para admitir la actualización programada (scheduled refresh)? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-126.png`,answers:{"Orígenes de datos (data sources)":{1:`1`,2:`2`,3:`3`},"Modo de licencia (license mode)":{1:`Embedded`,2:`Premium Per User (PPU)`,3:`Pro`}}},answer:{"Orígenes de datos (data sources)":`2`,"Modo de licencia (license mode)":`2`},alert:``,explanation:`Orígenes de datos (data sources): la base de datos de SQL Server local requiere una puerta de enlace (gateway). A la base de datos de Azure SQL solo se puede llegar mediante un punto de conexión (endpoint) privado, por lo que el servicio Power BI no puede acceder a ella por la red pública y también necesita una puerta de enlace (una puerta de enlace de datos local (on-premises data gateway) dentro de la red o una puerta de enlace de datos de red virtual). SharePoint Online es un origen en la nube al que el servicio accede directamente, por lo que no necesita puerta de enlace. Total: 2.

Modo de licencia (license mode): un área de trabajo (workspace) Pro (capacidad (capacity) compartida) permite como máximo 8 actualizaciones programadas (scheduled refreshes) al día. Premium Per User permite hasta 48 al día, por lo que 12 actualizaciones requieren PPU (o una capacidad Premium/Fabric). Embedded no es la opción adecuada para un requisito de actualización de un área de trabajo interna.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data refresh in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)
Microsoft Learn – What is a virtual network (VNet) data gateway? (https://learn.microsoft.com/en-us/data-integration/vnet/overview)`},127:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Tiene un origen de datos (data source) que contiene una columna. La columna contiene datos que distinguen mayúsculas de minúsculas. Tiene un modelo semántico de Power BI (Power BI semantic model) en modo DirectQuery. Se conecta al modelo y descubre que contiene valores no definidos y errores.

Debe resolver el problema.

Solución: Convierte implícitamente los valores al tipo requerido.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Los valores no definidos y los errores se deben a los datos que distinguen mayúsculas de minúsculas: el motor de Power BI (VertiPaq/DAX) no distingue mayúsculas de minúsculas, por lo que los valores que solo se diferencian en eso (por ejemplo, "ABC" y "abc") se tratan como el mismo valor, lo que produce resultados inesperados y errores en un modelo DirectQuery.

La conversión implícita de tipos no aborda las mayúsculas y minúsculas; el tipo de datos de los valores no es el problema. Los valores deben normalizarse (por ejemplo, convertirse todos a mayúsculas o a minúsculas) en el origen o en una transformación que admita plegado para que el modelo reciba valores coherentes.`,incorrects_explanation:``,referencies:`Microsoft Learn – DirectQuery in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about)`},128:{question:`Tiene un modelo semántico (semantic model) con las relaciones que se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-128.png

Desde: tabla (columna) | Relación | Hasta: tabla (columna) | Estado
FactOrderDetails (CustomerID) | Varios a uno (many-to-one) (*:1), única | DimCustomer (CustomerID) | Activa
FactOrderDetails (OrderDate) | Varios a uno (*:1), única | DimDate (Date) | Activa
FactOrderDetails (ShippedDate) | Varios a uno (*:1), única | DimDate (Date) | Inactiva
FactOrderDetails (RequiredDate) | Varios a uno (*:1), única | DimDate (Date) | Inactiva
FactOrderDetails (ProductID) | Varios a uno (*:1), única | DimProducts (ProductID) | Activa

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"DimDate es una dimensión [opción].":{1:`degenerada`,2:`realizadora de roles`,3:`de copo de nieve (snowflake)`},"Filtrar DimDate por una fecha específica [opción].":{1:`filtrará FactOrderDetails por OrderDate`,2:`filtrará FactOrderDetails por RequiredDate`,3:`filtrará FactOrderDetails por ShippedDate`,4:`no filtrará FactOrderDetails`}}},answer:{"DimDate es una dimensión [opción].":`2`,"Filtrar DimDate por una fecha específica [opción].":`1`},alert:``,explanation:`DimDate está relacionada con FactOrderDetails tres veces (OrderDate, ShippedDate y RequiredDate). Una dimensión que desempeña varios roles para la misma tabla de hechos (fact table) es una dimensión realizadora de roles (role-playing dimension).

Solo puede haber una relación activa entre dos tablas. La relación de OrderDate está activa, mientras que las de ShippedDate y RequiredDate están inactivas, por lo que un filtro en DimDate se propaga a FactOrderDetails a través de OrderDate. Las relaciones inactivas (inactive relationships) solo se usan cuando una medida (measure) las activa con USERELATIONSHIP.`,incorrects_explanation:``,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive)`},129:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) que importa datos de una base de datos de Microsoft SQL Server y una base de datos de Oracle. El modelo semántico está implementado en el servicio Power BI. Ya se usan parámetros para el origen de datos (data source) de SQL Server.

Está planeando realizar cambios en el modelo semántico que garanticen un comportamiento coherente en todos los orígenes de datos.

Debe habilitar la parametrización para el origen de datos de Oracle. La solución debe minimizar los cambios en el modelo existente.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Desde el servicio Power BI, establecer un valor de parámetro para el modelo.`,B:`Desde el servicio Power BI, modificar los parámetros del origen de datos (data source) de SQL Server.`,C:`Desde Power BI Desktop, modificar el origen de datos (data source) de Oracle para que use un parámetro y, a continuación, volver a publicar el modelo en el servicio Power BI.`,D:`Desde el servicio Power BI, crear un nuevo modelo semántico (semantic model) que use el modelo existente como origen de datos (data source) y, a continuación, parametrizar el nuevo modelo.`}},answer:`C`,alert:``,explanation:`Los parámetros de consulta se definen en Power Query, y el paso Source de una consulta debe hacer referencia a ellos. El origen de Oracle todavía no usa un parámetro, por lo que debe editar su consulta en Power BI Desktop para que haga referencia a un parámetro y volver a publicar el modelo. Después de eso, el valor del parámetro se puede administrar desde la configuración del modelo semántico (semantic model) en el servicio, igual que los parámetros de SQL Server.`,incorrects_explanation:`• A: En el servicio solo se pueden cambiar los valores de los parámetros que ya existen; no se puede crear un parámetro para el origen de Oracle.
• B: Cambiar los parámetros de SQL Server no afecta al origen de Oracle.
• D: Un nuevo modelo encadenado agrega complejidad innecesaria y no parametriza la conexión de Oracle del modelo existente.`,referencies:`Microsoft Learn – Using query parameters in Power Query (https://learn.microsoft.com/en-us/power-query/power-query-query-parameters)`},130:{question:`Tiene un panel (dashboard) que contiene iconos (tiles) anclados desde un único informe, como se muestra en la ilustración Original Dashboard.

Debe modificar el panel para que aparezca como se muestra en la ilustración Modified Dashboard.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Crear un archivo CSS personalizado.`,B:`Editar los detalles de cada icono (tile).`,C:`Cambiar el tema (theme) del panel (dashboard).`,D:`Cambiar el tema (theme) del informe.`}},answer:`C`,alert:`Las ilustraciones (Original/Modified Dashboard) no están incluidas en el PDF; se mantiene C, la respuesta habitual cuando el cambio afecta a la apariencia de todos los iconos (tiles).`,explanation:`Un tema (theme) de panel (dashboard) (Edit > Dashboard theme en el servicio Power BI) cambia a la vez los colores y el fondo de todos los iconos (tiles) del panel, por ejemplo, al cambiar al tema Dark o a un tema JSON personalizado. Se aplica al panel independientemente del informe desde el que se anclaron los iconos.`,incorrects_explanation:`• A: Los paneles de Power BI (Power BI dashboards) no admiten CSS personalizado.
• B: Los detalles del icono (tile) solo cambian el título, el subtítulo, el vínculo y propiedades similares de un icono, no la apariencia general del panel (dashboard).
• D: Cambiar el tema (theme) del informe no modifica el estilo de los iconos que ya están anclados a un panel.`,referencies:`Microsoft Learn – Use dashboard themes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-themes)`},131:{question:`Tiene un modelo semántico (semantic model) de Power BI Desktop que contiene una tabla denominada Sales. Sales contiene las siguientes columnas:

• OrderDate
• OrderID
• ProductID
• SalesAmount

Crea un objeto visual (visual) que muestra el campo SalesAmount a lo largo del tiempo. Descubre un valor atípico (outlier) en la columna SalesAmount.

Debe asegurarse de que el valor atípico influya lo menos posible en el objeto visual. La solución debe garantizar que el objeto visual siga mostrando las tendencias generales de los datos.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Crear una nueva columna que divida SalesAmount por el valor más alto de SalesAmount.`,B:`Habilitar la detección de anomalías para el objeto visual (visual).`,C:`Para el campo SalesAmount, establecer el tipo de agregado en Average.`,D:`Para el campo SalesAmount, establecer el tipo de agregado en Median.`}},answer:`D`,alert:``,explanation:`La mediana es el valor central de los datos y es robusta frente a los valores extremos: un único valor atípico (outlier) apenas la cambia. Por tanto, agregar SalesAmount con Median minimiza la influencia del valor atípico y sigue mostrando la tendencia a lo largo del tiempo.`,incorrects_explanation:`• A: Dividir por el máximo (que es el valor atípico (outlier)) solo cambia la escala de todos los valores; la forma de la línea y la influencia del valor atípico siguen siendo las mismas.
• B: La detección de anomalías resalta las anomalías y las explica, pero no reduce su influencia en los valores trazados.
• C: El promedio se ve muy afectado por los valores extremos.`,referencies:`Microsoft Learn – Work with aggregates (sum, average, and so on) in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/service-aggregates)`},132:{question:`Crea un área de trabajo de Fabric (Fabric workspace) denominada Workspace1. Publica un modelo semántico (semantic model) y un informe en Workspace1.

Debe configurar Workspace1 para que cumpla los siguientes requisitos:

• Proporcionar acceso a un grupo denominado Sales.
• Garantizar que Sales pueda invitar a otros usuarios a Workspace1.
• Seguir el principio de privilegio mínimo (principle of least privilege).

¿Qué rol debe asignar a Sales?`,options:{type:`single`,answers:{A:`Contributor`,B:`Member`,C:`Viewer`,D:`Admin`}},answer:`B`,alert:``,explanation:`Member es el rol más bajo del área de trabajo (workspace) que puede agregar otros usuarios a ella (los miembros pueden agregar usuarios con los roles Member, Contributor o Viewer). Admin también puede hacerlo, pero además administra la configuración del área de trabajo y a otros administradores, por lo que Member es el rol con menos privilegios que cumple el requisito.`,incorrects_explanation:`• A: Los usuarios con el rol Contributor pueden crear y editar contenido, pero no pueden agregar usuarios al área de trabajo (workspace).
• C: Los usuarios con el rol Viewer tienen acceso de solo lectura y no pueden agregar usuarios.
• D: Admin puede agregar usuarios, pero concede más privilegios de los necesarios.`,referencies:`Microsoft Learn – Roles in workspaces in Microsoft Fabric (https://learn.microsoft.com/en-us/fabric/fundamentals/roles-workspaces)`},133:{question:`Tiene un modelo semántico de Microsoft Power BI (Microsoft Power BI semantic model) que contiene tres tablas denominadas Orders, Date y City. Hay una relación de uno a varios (one-to-many) entre Date y Orders y entre City y Orders.

El modelo contiene dos roles de seguridad de nivel de fila (row-level security, RLS) denominados Role1 y Role2. Role1 contiene el siguiente filtro.

City[State Province] = "Kentucky"

Role2 contiene el siguiente filtro.

Date[Calendar Year] = 2020

Si un usuario es miembro de Role1 y de Role2, ¿qué datos verá en un informe que use el modelo?`,options:{type:`single`,answers:{A:`El usuario recibirá un error y no podrá ver los datos en el informe.`,B:`El usuario solo verá los datos cuyo valor de State Province sea Kentucky.`,C:`El usuario solo verá los datos cuyo valor de State Province sea Kentucky y cuyo Calendar Year sea 2020.`,D:`El usuario verá los datos cuyo valor de State Province sea Kentucky o cuyo Calendar Year sea 2020.`}},answer:`D`,alert:``,explanation:`Los roles de RLS son aditivos: cuando un usuario pertenece a varios roles, las filas que puede ver son la unión de las filas permitidas por cada rol. Por tanto, el usuario ve las filas de Orders en las que el estado es Kentucky O el año natural es 2020.`,incorrects_explanation:`• A: La pertenencia a varios roles se admite y no produce ningún error.
• B: Esto omite las filas concedidas por Role2.
• C: Los filtros de roles diferentes se combinan con OR (unión), no con AND (intersección).`,referencies:`Microsoft Learn – Row-level security (RLS) guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance)
Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)`},134:{question:`Está creando un informe de Power BI de una sola página. Algunos usuarios navegarán por el informe con un teclado y otros lo harán con un lector de pantalla.

Debe asegurarse de que los usuarios puedan consumir el contenido de una página del informe en un orden lógico.

¿Qué debe configurar en la página del informe?`,options:{type:`single`,answers:{A:`la posición X`,B:`el orden de las capas`,C:`el orden de tabulación (tab order)`,D:`el orden de los marcadores (bookmarks)`}},answer:`C`,alert:``,explanation:`El orden de tabulación (tab order) (View > Selection pane > Tab order) determina la secuencia en la que los usuarios de teclado se desplazan entre los objetos visuales (visuals) con la tecla Tab y el orden en el que los lectores de pantalla los anuncian. Establecerlo de modo que coincida con el diseño visual permite a estos usuarios consumir la página en un orden lógico; los elementos decorativos también se pueden ocultar del orden de tabulación.`,incorrects_explanation:`• A: La posición X cambia dónde se coloca un objeto visual (visual) en el lienzo (canvas), pero no define la secuencia de navegación.
• B: El orden de las capas controla qué objetos visuales aparecen delante de otros, no el orden del teclado o del lector de pantalla.
• D: El orden de los marcadores (bookmarks) afecta a la navegación por marcadores, no al desplazamiento entre los objetos visuales de una página.`,referencies:`Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports)`},135:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) que contiene dos tablas denominadas Sales y Date. La tabla Sales contiene tres medidas (measures) denominadas Order Quantity, Product Cost y Sales Amount.

Debe crear el objeto visual (visual) que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-135.png

¿En qué sección del área Fields debe colocar las medidas?`,options:{type:`single`,answers:{A:`Rows`,B:`Values`,C:`Columns`,D:`Drill through`}},answer:`B`,alert:``,explanation:`La ilustración es una matriz (matrix) con los años como columnas y las tres medidas (measures) como filas. Las medidas siempre se colocan en el área Values de una matriz; Year va en Columns. Para mostrar las medidas como filas, active la opción Switch values to rows (Format > Values > Options).`,incorrects_explanation:`• A: El área Rows acepta columnas (campos de agrupación), no medidas (measures).
• C: El área Columns contiene el campo de año, no las medidas.
• D: Los campos de obtención de detalles (drill-through) definen destinos de obtención de detalles y no muestran valores en el objeto visual (visual).`,referencies:`Microsoft Learn – Create a matrix visual in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/desktop-matrix-visual)`},136:{question:`Tiene un informe de Power BI. Tiene previsto usar la característica Analyze para explicar distribuciones inusuales en los objetos visuales (visuals).

Debe identificar información relevante en los datos.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Hacer clic con el botón derecho en un punto de datos de un objeto visual (visual) y, a continuación, seleccionar Analyze.`,B:`Seleccionar el objeto visual (visual) y, a continuación, seleccionar Get insights en la barra de acciones.`,C:`Crear un gráfico de dispersión (scatter chart) y, a continuación, agregar una línea de tendencia (trend line) al gráfico.`,D:`Crear una previsión (forecast) mediante el panel Analytics.`}},answer:`A`,alert:``,explanation:`La característica Analyze se abre haciendo clic con el botón derecho en un punto de datos de un objeto visual (visual), seleccionando Analyze y eligiendo después Explain the increase/decrease o Find where this distribution is different. Power BI ejecuta aprendizaje automático sobre los datos y devuelve objetos visuales de información que explican la distribución.`,incorrects_explanation:`• B: Get insights (Quick insights) es una característica independiente que examina un informe o modelo en busca de información relevante; no es la característica Analyze sobre un punto de datos.
• C: Una línea de tendencia (trend line) muestra la tendencia general, pero no explica las distribuciones inusuales.
• D: La previsión predice valores futuros; no explica las distribuciones.`,referencies:`Microsoft Learn – Apply insights in Power BI to explain fluctuations in visuals (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-insights)`},137:{question:`Tiene un modelo semántico (semantic model) que contiene dos tablas denominadas DimCustomer y FactOrderDetails. La clave principal de DimCustomer es CustomerID. FactOrderDetails contiene una columna denominada CustomerID que se puede usar para la relación con DimCustomer. Es posible que varias filas de FactOrderDetails tengan el mismo valor de CustomerID.

Debe crear una relación de FactOrderDetails a DimCustomer. La solución debe optimizar el rendimiento de las consultas.

¿Qué debe crear?`,options:{type:`single`,answers:{A:`una relación activa, de dirección única y de varios a uno (many-to-one)`,B:`una relación activa, de dirección única y de uno a varios (one-to-many)`,C:`una relación activa, bidireccional (bi-directional) y de varios a uno (many-to-one)`,D:`una relación inactiva, de dirección única y de uno a varios (one-to-many)`}},answer:`A`,alert:``,explanation:`De FactOrderDetails (muchas filas por cliente) a DimCustomer (CustomerID único), la cardinalidad es de varios a uno (many-to-one). La relación debe estar activa para que los filtros se propaguen automáticamente, y el filtrado en dirección única (de DimCustomer a FactOrderDetails) ofrece el mejor rendimiento y evita la ambigüedad.`,incorrects_explanation:`• B: Vista de FactOrderDetails a DimCustomer, la cardinalidad es de varios a uno (many-to-one), no de uno a varios (one-to-many).
• C: El filtrado bidireccional (bi-directional) agrega sobrecarga y posible ambigüedad; debe usarse solo cuando sea necesario.
• D: Una relación inactiva (inactive relationship) no propaga filtros a menos que se active con USERELATIONSHIP.`,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Bi-directional relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering)`},138:{question:`Tiene un informe de Power BI que contiene un gráfico de barras agrupadas (clustered bar chart). El gráfico tiene un eje X denominado Sales y un eje Y denominado Year. El gráfico muestra datos de ventas de los años 2020 a 2024.

Debe crear un cálculo visual para mostrar un total acumulado de ventas que sea igual a la suma de las ventas del año actual más todas las ventas de los años anteriores.

¿Qué expresión DAX debe usar?`,options:{type:`single`,answers:{A:`CALCULATE ( [Sales], 'Date'[Year] = MAX ( 'Date'[Year] ) )`,B:`RUNNINGSUM ( [Year] )`,C:`RUNNINGSUM ( [Sales] )`,D:`MOVINGAVERAGE ( [Sales], 4 )`}},answer:`C`,alert:``,explanation:`Los cálculos visuales operan sobre los campos del objeto visual (visual). RUNNINGSUM([Sales]) suma el valor de Sales de cada año a los valores de todos los años anteriores a lo largo del eje del objeto visual (Year), lo que produce el total acumulado.`,incorrects_explanation:`• A: Esto devuelve solo las ventas del año actual, no un total acumulado.
• B: Acumula los valores de Year en lugar de los de Sales.
• D: Una media móvil devuelve promedios sobre una ventana, no una suma acumulada.`,referencies:`Microsoft Learn – Using visual calculations (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-visual-calculations-overview)
Microsoft Learn – RUNNINGSUM function (DAX) (https://learn.microsoft.com/en-us/dax/runningsum-function-dax)`},139:{question:`Tiene previsto crear un modelo semántico de Power BI (Power BI semantic model) denominado Model1 que contendrá datos de una base de datos de Azure SQL. Model1 tendrá las siguientes tablas.

image/PL-300/PL-300-options-139.png

Durante los últimos tres días, la actualización (refresh) en Power BI ha dado error y recibe el siguiente mensaje de error: "Ha alcanzado la asignación de memoria máxima permitida para su nivel. Considere la posibilidad de actualizar a un nivel con más memoria disponible."

Debe resolver el error y garantizar que los tiempos de respuesta de las consultas se minimicen para los usuarios finales.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Combinar (merge) las tablas Sales person e Invoice en función de la columna SalesPersonId.`,B:`Cambiar la tabla Invoice a una tabla compuesta que contenga los datos históricos como tabla DirectQuery y los datos activos como tabla Import y, a continuación, crear particiones en la tabla.`,C:`Cambiar la tabla Invoice a una tabla DirectQuery y leer los datos en vivo desde el origen, conservando solo las tablas de dimensiones (dimension tables) como tablas Import.`,D:`Reducir el tamaño de la tabla Invoice resumiendo las ventas por Product, Sales person, Calendar y Customer.`}},answer:`B`,alert:`La imagen de las tablas del PDF (DimCustomer, FactSales...) no coincide con el texto de la pregunta (que habla de Invoice y Sales person); se mantiene B (tabla híbrida), aunque es una pregunta discutida y la opción D también podría defenderse si no se necesita el detalle por factura.`,explanation:`La actualización (refresh) da error porque la tabla de hechos (fact table) importada (Invoice) supera la memoria disponible para el nivel de capacidad (capacity). Una tabla híbrida (actualización incremental (incremental refresh) con particiones (partitions) en tiempo real/DirectQuery) mantiene los datos más recientes y consultados con frecuencia en particiones Import y deja la gran parte histórica en DirectQuery. Esto reduce la memoria consumida por el modelo y mantiene el rápido rendimiento de Import para la mayoría de las consultas.

La creación de particiones también implica que cada actualización procesa solo las particiones activas en lugar de volver a cargar la tabla completa.`,incorrects_explanation:`• A: Combinar una dimensión en la tabla de hechos (fact table) aumenta el tamaño de la tabla de hechos y empeora el problema de memoria.
• C: Convertir toda la tabla Invoice a DirectQuery corrige el error de memoria, pero todas las consultas van al origen, por lo que los tiempos de respuesta no se minimizan.
• D: Resumir pierde el detalle de nivel de factura que requiere el modelo.`,referencies:`Microsoft Learn – Incremental refresh and real-time data for semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview)
Microsoft Learn – Use composite models in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-composite-models)`},140:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Las tablas tienen las siguientes relaciones.

image/PL-300/PL-300-options-140.png

Tabla de origen | Columna de origen | Tabla de destino | Columna de destino | Relación
Sales | SalespersonID | Salesperson | SalespersonID | Activa
Sales | CityID | CityData | CityID | Activa

Tiene 100 vendedores en 10,000 ciudades. Cada vendedor vende en varias ciudades. Importa un millón de filas en la tabla Sales.

Debe reducir el tamaño de Model1. La solución debe garantizar que pueda analizar el número total de ventas por vendedor y ciudad.

Solución: Quita la tabla Salesperson.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:`Pregunta de una serie con contexto incompleto en el PDF; se mantiene B porque la tabla Salesperson es pequeña y necesaria para analizar por vendedor.`,explanation:`Analizar las ventas por vendedor requiere los atributos del vendedor (como su nombre) almacenados en la tabla Salesperson. Con solo 100 filas, la tabla Salesperson apenas contribuye al tamaño del modelo, por lo que quitarla no reduce el modelo de forma significativa y pierde información necesaria para el análisis.

Las reducciones de tamaño deben centrarse en la gran tabla de hechos (fact table) Sales, por ejemplo, quitando las columnas que no se necesitan (como ProductID).`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},141:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Las tablas tienen las siguientes relaciones.

image/PL-300/PL-300-options-141.png

Tabla de origen | Columna de origen | Tabla de destino | Columna de destino | Relación
Sales | SalespersonID | Salesperson | SalespersonID | Activa
Sales | CityID | CityData | CityID | Activa

Tiene 100 vendedores en 10,000 ciudades. Cada vendedor vende en varias ciudades. Importa un millón de filas en la tabla Sales.

Debe reducir el tamaño de Model1. La solución debe garantizar que pueda analizar el número total de ventas por vendedor y ciudad.

Solución: Resume los datos de la tabla Sales por SalesPersonID.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Resumir la tabla Sales solo por SalesPersonID elimina CityID de la granularidad de la tabla. El modelo podría entonces informar de las ventas por vendedor, pero ya no por vendedor y ciudad, por lo que no se cumple el requisito. Un resumen válido tendría que conservar tanto SalesPersonID como CityID.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},142:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Las tablas tienen las siguientes relaciones.

image/PL-300/PL-300-options-142.png

Tabla de origen | Columna de origen | Tabla de destino | Columna de destino | Relación
Sales | SalespersonID | Salesperson | SalespersonID | Activa
Sales | CityID | CityData | CityID | Activa

Tiene 100 vendedores en 10,000 ciudades. Cada vendedor vende en varias ciudades. Importa un millón de filas en la tabla Sales.

Debe reducir el tamaño de Model1. La solución debe garantizar que pueda analizar el número total de ventas por vendedor y ciudad.

Solución: Quita la columna ProductID de la tabla Sales.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`ProductID no es necesaria para analizar el número de ventas por vendedor y ciudad. Quitar una columna innecesaria de la tabla de hechos (fact table) de un millón de filas reduce el tamaño del modelo (menos columnas que almacenar y comprimir), mientras que SalespersonID y CityID, y sus relaciones, siguen disponibles para el análisis requerido.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},143:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Las tablas tienen las siguientes relaciones.

image/PL-300/PL-300-options-143.png

Tabla de origen | Columna de origen | Tabla de destino | Columna de destino | Relación
Sales | SalespersonID | Salesperson | SalespersonID | Activa
Sales | CityID | CityData | CityID | Activa

Tiene 100 vendedores en 10,000 ciudades. Cada vendedor vende en varias ciudades. Importa un millón de filas en la tabla Sales.

Debe reducir el tamaño de Model1. La solución debe garantizar que pueda analizar el número total de ventas por vendedor y ciudad.

Solución: Quita la columna CityID de la tabla Sales.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`CityID es la clave que relaciona Sales con CityData. Quitarla rompe la relación y hace imposible analizar las ventas por ciudad, por lo que no se cumple el requisito.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},144:{question:`Ha creado una medida (measure) denominada TotalRevenue mediante SUM(Sales[SalesAmount]). Los usuarios empresariales quieren ver los ingresos totales del año actual, pero solo de los productos de la categoría 'Premium', y este filtro debe mantenerse incluso cuando se cambien otras segmentaciones de datos (slicers) del informe.

Está implementando esto mediante una fórmula CALCULATE. ¿Qué fórmula DAX implementa correctamente este requisito?`,options:{type:`single`,answers:{A:`CALCULATE(SUM(Sales[SalesAmount]), Products[Category]="Premium", YEAR(TODAY())=YEAR(MAX(Calendar[Date])))`,B:`SUM(Sales[SalesAmount]) + FILTER(Products, Products[Category]="Premium")`,C:`SUMIF(Products[Category], "Premium", Sales[SalesAmount]) + YEAR(Calendar[Date])`,D:`SUM(FILTER(Sales, YEAR(Sales[SalesDate])=YEAR(TODAY()))) for Products[Category]="Premium"`,E:`CALCULATE(SUM(Sales[SalesAmount]), ALL(Products), Products[Category]="Premium")`}},answer:`A`,alert:`Se mantiene A porque es la única opción que aplica ambas condiciones (Premium y año actual), pero tal como está escrita no es DAX válido (MAX dentro de un filtro booleano de CALCULATE); la explicación incluye la forma correcta.`,explanation:`CALCULATE evalúa la agregación (aggregation) en un contexto de filtro (filter context) modificado. La opción A es la única que aplica las dos condiciones requeridas: un filtro en la categoría Premium (que invalida cualquier segmentación de datos (slicer) en la columna de categoría) y un filtro para el año actual.

Nota: tal como está escrita, la opción A no es DAX estrictamente válido, porque un argumento de filtro booleano de CALCULATE no puede contener una agregación como MAX. Una versión funcional de la misma idea es:

Premium Revenue CY =
CALCULATE (
    SUM ( Sales[SalesAmount] ),
    Products[Category] = "Premium",
    YEAR ( 'Calendar'[Date] ) = YEAR ( TODAY () )
)`,incorrects_explanation:`• B: Suma una tabla devuelta por FILTER a un número, lo que no es DAX válido.
• C: SUMIF es una función de Excel, no una función DAX, y la lógica del año no tiene sentido.
• D: Pseudocódigo; no es sintaxis DAX válida.
• E: Filtra la categoría Premium, pero no tiene ninguna condición de año actual, por lo que no cumple el requisito.`,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)`},145:{question:`Ha publicado un informe de Power BI en un área de trabajo (workspace) y su responsable debe recibir cada lunes por la mañana un correo electrónico automatizado que resuma el rendimiento de las ventas de la semana anterior. También debe garantizar que un subconjunto específico de usuarios pueda ver el informe, mientras que otros vean una versión filtrada por su región.

¿Qué características debe configurar para cumplir ambos requisitos?`,options:{type:`single`,answers:{A:`Configurar una suscripción (subscription) para el correo electrónico de su responsable e implementar roles de seguridad de nivel de fila (row-level security, RLS) para filtrar el informe por región para los distintos usuarios.`,B:`Crear una actualización programada (scheduled refresh) del modelo semántico (semantic model) y establecer permisos individuales del conjunto de datos (dataset) para controlar quién puede ver el informe.`,C:`Publicar una aplicación (app) con el informe y configurar una alerta de datos (data alert) en la medida (measure) de ventas totales para desencadenar correos electrónicos cuando se superen los umbrales.`,D:`Configurar la exportación de un informe paginado (paginated report) al correo electrónico y usar roles del área de trabajo (workspace) para asignar acceso basado en la región.`,E:`Configurar una puerta de enlace (gateway) para insertar actualizaciones (refreshes) de datos y usar etiquetas de confidencialidad (sensitivity labels) para restringir la visibilidad del informe por región.`}},answer:`A`,alert:``,explanation:`Una suscripción (subscription) envía por correo electrónico una instantánea del informe (o de una página) según una programación, por ejemplo, cada lunes por la mañana, de modo que el responsable la recibe automáticamente.

Los roles de seguridad de nivel de fila (row-level security, RLS) filtran los datos según el usuario que ha iniciado sesión, de modo que el mismo informe muestra a cada usuario solo las filas de su región.`,incorrects_explanation:`• B: La actualización programada (scheduled refresh) solo actualiza los datos; los permisos del modelo semántico (semantic model) conceden o deniegan el acceso, pero no filtran filas por región.
• C: Las alertas de datos (data alerts) se activan cuando se cruza un umbral, no según una programación semanal, y una aplicación (app) no filtra los datos por región.
• D: Los roles del área de trabajo (workspace) controlan lo que los usuarios pueden hacer con los elementos del área de trabajo, no qué filas de datos ven.
• E: Las puertas de enlace (gateways) proporcionan conectividad a datos locales, y las etiquetas de confidencialidad (sensitivity labels) clasifican y protegen el contenido; ninguna de las dos filtra los datos por región.`,referencies:`Microsoft Learn – Email subscriptions for reports and dashboards in the Power BI service (https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-subscribe)
Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)`},146:{question:`Está diseñando un panel (dashboard) en Power BI para realizar un seguimiento de los indicadores clave de rendimiento (KPIs) de un equipo de la cadena de suministro. El equipo necesita supervisar los niveles de inventario de 20 almacenes diferentes y quiere identificar rápidamente qué almacenes están por debajo de los niveles objetivo.

Está considerando qué técnica de visualización e interacción proporcionaría la mejor experiencia de usuario. ¿Qué combinación de enfoques cubrirá de forma más eficaz los requisitos de este panel?`,options:{type:`multiple`,answers:{A:`Usar objetos visuales (visuals) de tarjeta (card) para cada almacén que muestren el inventario actual, aplicar formato condicional (conditional formatting) para resaltar los que estén por debajo del objetivo y agregar una segmentación de datos (slicer) para la selección de almacenes que permita la exploración en profundidad.`,B:`Usar un único objeto visual (visual) de tabla que muestre los 20 almacenes con formato condicional (conditional formatting) personalizado de nivel de columna para resaltar las filas por debajo del objetivo y aplicar una ordenación en la columna de variación respecto al objetivo.`,C:`Crear 20 objetos visuales (visuals) de medidor (gauge) de un solo valor independientes, uno para cada almacén, y apilarlos verticalmente en la página para mostrarlos todos a la vez.`,D:`Usar un objeto visual (visual) de matriz (matrix) con los almacenes como filas y las métricas como columnas y, a continuación, configurar la obtención de detalles (drillthrough) hacia las transacciones de inventario detalladas de cada almacén.`,E:`Crear un gráfico de barras agrupadas (clustered bar chart) con los nombres de los almacenes en el eje Y y el inventario actual y el inventario objetivo en el eje X, y usar una segmentación de datos (slicer) para filtrar por categoría de inventario.`}},answer:[`A`,`B`,`E`],alert:`Pregunta de diseño con un componente subjetivo: se mantiene la respuesta original (A, B, E), aunque la opción D (matriz (matrix)) también podría ser aceptable en otro contexto.`,explanation:`Los paneles (dashboards) de KPI eficaces equilibran la densidad de información con la claridad y permiten a los usuarios detectar excepciones rápidamente.

• Los objetos visuales (visuals) de tarjeta (card) con formato condicional (conditional formatting) muestran el estado de un vistazo y resaltan las excepciones con color; una segmentación de datos (slicer) permite un análisis centrado en un único almacén.
• Un objeto visual de tabla con formato condicional en la columna de variación permite una comparación detallada de todos los almacenes, y la ordenación muestra primero los elementos prioritarios.
• Un gráfico de barras agrupadas (clustered bar chart) compara en paralelo el inventario actual con el objetivo, lo que hace evidente la variación mediante la longitud de las barras, y la segmentación de datos permite el análisis por categoría.

Estos tres enfoques son prácticos y se escalan a 20 almacenes, a la vez que contribuyen directamente al objetivo de identificar rápidamente los almacenes por debajo del objetivo.`,incorrects_explanation:`• C: Veinte medidores (gauges) independientes consumen mucho espacio, son difíciles de comparar entre sí y no se escalan bien en una sola página.
• D: Una matriz (matrix) es razonable para la comparación, pero la obtención de detalles (drillthrough) hacia las transacciones se orienta a la investigación y no a la identificación rápida de excepciones, que es el requisito indicado.`,referencies:`Microsoft Learn – Apply conditional formatting in tables and matrixes (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting)
Microsoft Learn – Tips for designing a great Power BI dashboard (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips)`},147:{question:`Su organización usa una base de datos de SQL Server que contiene millones de transacciones de ventas. Está creando un modelo semántico de Power BI (Power BI semantic model) que usarán más de 200 analistas de toda la empresa que necesitan explorar los datos de forma interactiva con tiempos de respuesta inferiores a un segundo. La base de datos se actualiza periódicamente con nuevas transacciones a lo largo del día.

Sin embargo, observa que las importaciones completas consumirían una cantidad considerable de recursos de la capacidad (capacity) Premium y que los tiempos de actualización (refresh) serían largos.

¿Qué combinación de modo de almacenamiento (storage mode) y estrategia de actualización equilibraría mejor el rendimiento, el uso de la capacidad y la actualidad de los datos en este escenario?`,options:{type:`single`,answers:{A:`Usar el modo DirectQuery con una actualización programada (scheduled refresh) cada 4 horas para garantizar la eficiencia de la capacidad (capacity) e información en tiempo real.`,B:`Usar el modo Import con actualización incremental (incremental refresh), cargando solo las transacciones nuevas desde la última actualización para minimizar el uso de la capacidad (capacity) y mantener un rendimiento óptimo de las consultas.`,C:`Usar el modo Direct Lake para cargar los datos automáticamente y proporcionar un rendimiento casi en tiempo real sin configuración manual.`,D:`Usar exclusivamente el modo DirectQuery para garantizar que todos los analistas consulten siempre directamente la base de datos de origen sin ningún almacenamiento en caché.`}},answer:`B`,alert:``,explanation:`La actualización incremental (incremental refresh) está diseñada para tablas grandes que reciben actualizaciones periódicas. El historial completo se almacena en el formato de columnas en memoria (VertiPaq), que ofrece el rápido rendimiento de consultas que necesitan más de 200 analistas simultáneos, mientras que cada actualización solo carga las particiones (partitions) nuevas o modificadas. Esto reduce drásticamente el tiempo de actualización y el consumo de capacidad (capacity) en comparación con las importaciones completas.

La actualidad de los datos se consigue programando actualizaciones incrementales frecuentes (y, en una capacidad Premium/Fabric, se puede agregar opcionalmente una partición (partition) de DirectQuery en tiempo real).`,incorrects_explanation:`• A: DirectQuery no importa datos, por lo que no hay ningún ciclo de actualización (refresh) de datos que programar; además, consultar millones de filas para más de 200 usuarios supone una gran carga para el origen y rara vez logra respuestas inferiores a un segundo.
• C: Direct Lake requiere que los datos ya estén almacenados como tablas Delta en OneLake (un lakehouse o warehouse de Fabric). No es una opción automática para una base de datos de SQL Server existente.
• D: DirectQuery puro repite el problema de rendimiento: cada interacción llega a la base de datos de origen, lo que entra en conflicto con el requisito de respuesta inferior a un segundo.`,referencies:`Microsoft Learn – Incremental refresh and real-time data for semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview)
Microsoft Learn – Semantic model modes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand)`},148:{question:`Está conectando un modelo semántico de Power BI (Power BI semantic model) a un gran almacenamiento de datos (data warehouse) de SQL Server que contiene más de 50 millones de transacciones de ventas. La empresa requiere capacidades de análisis en tiempo real y un rendimiento de consultas casi instantáneo para paneles (dashboards) ejecutivos que se actualizan varias veces al día. El almacenamiento de datos tiene un esquema en estrella (star schema) sólido con índices y particiones optimizados.

¿Qué modo de almacenamiento (storage mode) debe recomendar y por qué?`,options:{type:`single`,answers:{A:`El modo Import, porque proporciona el rendimiento de consultas más rápido y elimina la dependencia del sistema de origen.`,B:`El modo DirectQuery, porque garantiza el acceso a los datos en tiempo real y reduce el tamaño del modelo, aunque el rendimiento de las consultas depende de la optimización del sistema de origen.`,C:`El modo Direct Lake, porque combina la velocidad del modo Import con las ventajas en tiempo real de DirectQuery al consultar directamente el lakehouse.`,D:`El modo Dual, que combina Import para los datos históricos con DirectQuery para las transacciones actuales.`}},answer:`B`,alert:`Se mantiene la respuesta B. Se ha corregido la explicación original, que afirmaba que el modo Dual no existe: Dual sí es un modo de almacenamiento (storage mode) de tabla, pero no realiza la división entre datos históricos y actuales que describe la opción D.`,explanation:`Los datos en tiempo real son el requisito crítico, y el almacenamiento de datos (data warehouse) de origen ya está optimizado (esquema en estrella (star schema), índices, particiones) para responder a las consultas de forma eficiente. DirectQuery envía cada consulta al origen, por lo que los resultados siempre están actualizados sin esperar a una actualización programada (scheduled refresh), y el modelo se mantiene pequeño. La contrapartida, correctamente indicada en la opción, es que el rendimiento de las consultas depende de lo bien optimizado que esté el origen.

El modo Import es más rápido en el momento de la consulta, pero no puede ofrecer datos en tiempo real: los datos solo son tan recientes como la última actualización.`,incorrects_explanation:`• A: Import ofrece las consultas más rápidas, pero los datos solo son tan recientes como la última actualización (refresh), por lo que no cumple el requisito de tiempo real.
• C: Direct Lake solo funciona sobre tablas Delta en OneLake de Microsoft Fabric (lakehouse o warehouse), no sobre un almacenamiento de datos (data warehouse) de SQL Server existente.
• D: Dual es un modo de almacenamiento (storage mode) de tabla real, pero es una configuración por tabla (normalmente para tablas de dimensiones (dimension tables) en modelos compuestos (composite models)) que permite que una tabla actúe como Import o DirectQuery según la consulta. No divide los datos históricos y actuales; ese patrón es una tabla híbrida (actualización incremental (incremental refresh) con una partición (partition) de DirectQuery en tiempo real).`,referencies:`Microsoft Learn – DirectQuery in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about)
Microsoft Learn – Manage storage mode in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode)
Microsoft Learn – Direct Lake overview (https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview)`},149:{question:`Mientras genera perfiles de un nuevo conjunto de datos (dataset) de clientes en Power Query, observa que la columna CustomerID contiene aproximadamente un 8% de valores nulos dispersos por toda ella y que la columna Email tiene un formato mixto de mayúsculas y minúsculas (algunos valores en mayúsculas, otros en minúsculas y otros mezclados). El conjunto de datos se usará en una tabla de dimensiones (dimension table) que debe admitir relaciones de uno a varios (one-to-many) con tablas de hechos (fact tables).

¿Cuáles son las acciones adecuadas para abordar estos problemas de calidad de datos?`,options:{type:`single`,answers:{A:`Quitar todas las filas con valores nulos de CustomerID y aplicar la función Text.Upper() para estandarizar la columna Email en mayúsculas.`,B:`Reemplazar los valores nulos de CustomerID por un identificador predeterminado como 0 o -1 y usar el cuadro de diálogo Format Cells para cambiar el formato de mayúsculas y minúsculas de Email.`,C:`Dejar los valores nulos tal como están, ya que representan datos que faltan y deben conservarse, y aplicar Text.Proper() a Email para poner en mayúscula la inicial de cada palabra.`,D:`Crear una función personalizada para interpolar los valores que faltan de CustomerID en función de las filas adyacentes y convertir Email a minúsculas por coherencia.`}},answer:`A`,alert:``,explanation:`CustomerID será la clave en el lado uno de las relaciones, por lo que debe contener valores únicos y no nulos. Las filas sin clave no se pueden relacionar de forma confiable con las filas de hechos y deben quitarse (o investigarse en el origen).

Para la columna Email, cualquier transformación coherente de mayúsculas y minúsculas realizada con una función de texto de Power Query (Text.Upper, Text.Lower) estandariza los valores y evita duplicados que solo se diferencian en las mayúsculas y minúsculas. La opción A es la única que combina ambas acciones correctas.`,incorrects_explanation:`• B: Format Cells es una característica de Excel y no existe en Power Query; asignar el mismo identificador predeterminado a muchas filas también crearía claves duplicadas en el lado uno.
• C: No se pueden mantener claves nulas en una dimensión usada en el lado uno de una relación, y poner en mayúscula la inicial de cada palabra no es un estándar razonable para direcciones de correo electrónico.
• D: Interpolar valores de clave a partir de filas adyacentes inventa identidades de cliente falsas.`,referencies:`Microsoft Learn – Text.Upper (https://learn.microsoft.com/en-us/powerquery-m/text-upper)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},150:{question:`Ha creado una tabla de hechos (fact table) y tablas de dimensiones (dimension tables) en su modelo de Power BI con las siguientes relaciones:

• Date (dimensión) uno a varios (one-to-many) Sales (hechos)
• Product (dimensión) uno a varios Sales (hechos)
• Customer (dimensión) uno a varios Sales (hechos)

Observa que, cuando filtra por un Customer específico, los objetos visuales (visuals) muestran las ventas filtradas correctas, pero la segmentación de datos (slicer) de la dimensión Product parece no responder al filtro de Customer.

¿Qué configuración de relaciones es la causa más probable de este problema?`,options:{type:`single`,answers:{A:`La relación de Product a Sales tiene la dirección del filtro cruzado (cross-filter direction) establecida en 'Single' en lugar de 'Both'.`,B:`La relación de Customer a Sales está activa, pero la relación de Product a Sales está establecida como inactiva, lo que interrumpe la propagación del filtro.`,C:`Las relaciones tienen configuraciones de cardinalidad diferentes; una es de uno a uno (one-to-one), mientras que la otra es de uno a varios (one-to-many).`,D:`A la dimensión Date le falta una relación con la tabla de hechos (fact table) Sales, lo que interrumpe la cadena de filtros.`}},answer:`A`,alert:`El original indicaba B (relación Product–Sales inactiva). El síntoma descrito (la segmentación de datos (slicer) de Product no se filtra por el cliente) es el comportamiento normal de una relación con dirección de filtro Single: el filtro no sube de Sales a Product. Por lo tanto, la respuesta correcta es A.`,explanation:`En un esquema en estrella (star schema), un filtro en Customer fluye de Customer a Sales (del lado uno al lado varios), por lo que los objetos visuales (visuals) de ventas se filtran correctamente. Para que la segmentación de datos (slicer) de Product muestre solo los productos comprados por ese cliente, el filtro debe continuar de Sales hacia Product, es decir, del lado varios al lado uno. Con la dirección del filtro cruzado (cross-filter direction) única predeterminada, los filtros nunca se propagan en ese sentido, por lo que la segmentación de datos de Product sigue mostrando todos los productos.

Establecer la relación Product–Sales en Both (o, preferiblemente, agregar a la segmentación de datos un filtro de nivel de objeto visual, como una medida (measure) de ventas que no esté en blanco) hace que la segmentación de datos responda al filtro de Customer.`,incorrects_explanation:`• B: Si la relación Product–Sales estuviera inactiva, seleccionar un producto tampoco filtraría los objetos visuales (visuals) de ventas; nada en el escenario lo indica. La regla de 'solo una relación activa' se aplica a varias relaciones entre el mismo par de tablas, no a dimensiones diferentes.
• C: Las diferencias de cardinalidad no explican este síntoma; las tres relaciones se describen como de uno a varios (one-to-many).
• D: La relación de Date no tiene nada que ver con cómo un filtro de Customer llega a la tabla Product.`,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Bi-directional relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering)`},151:{question:`Está diseñando una medida (measure) de inteligencia de tiempo (time intelligence) para analizar el rendimiento de las ventas del año hasta la fecha. Debe crear una medida que calcule automáticamente la suma de las ventas desde el 1 de enero hasta la fecha actual del año seleccionado, y esta medida debe funcionar correctamente independientemente del valor de la segmentación de datos (slicer) de fecha que seleccione el usuario.

¿Qué patrón de DAX es el más adecuado para implementar este requisito?`,options:{type:`single`,answers:{A:`Usar CALCULATE con DATESBETWEEN e intervalos de fechas codificados de forma rígida para cada mes.`,B:`Usar CALCULATE con la función DATESYTD para establecer automáticamente el límite del año hasta la fecha según el contexto de fecha.`,C:`Usar SUMIFS con un filtro directo de la columna de fecha para lograr el mismo resultado.`,D:`Crear una columna calculada (calculated column) que marque cada fila como dentro o fuera del intervalo YTD y, a continuación, sumar las filas marcadas como dentro del intervalo.`}},answer:`B`,alert:``,explanation:`DATESYTD es una función de inteligencia de tiempo (time intelligence) que devuelve las fechas desde el inicio del año hasta la última fecha del contexto de filtro (filter context) actual. Usada como filtro en CALCULATE, se adapta automáticamente a la fecha que seleccione el usuario:

Sales YTD =
CALCULATE (
    SUM ( Sales[SalesAmount] ),
    DATESYTD ( 'Date'[Date] )
)

TOTALYTD es una forma abreviada equivalente del mismo patrón.`,incorrects_explanation:`• A: Los intervalos de fechas codificados de forma rígida no se adaptan a la selección del usuario y requieren mantenimiento.
• C: SUMIFS es una función de Excel; no existe en DAX.
• D: Las columnas calculadas (calculated columns) se calculan en el momento de la actualización (refresh) y no responden a las selecciones de la segmentación de datos (slicer), por lo que la marca no seguiría la fecha seleccionada.`,referencies:`Microsoft Learn – DATESYTD function (DAX) (https://learn.microsoft.com/en-us/dax/datesytd-function-dax)
Microsoft Learn – TOTALYTD function (DAX) (https://learn.microsoft.com/en-us/dax/totalytd-function-dax)`},152:{question:`Crea el siguiente paso mediante Power Query Editor.

= Table.ReplaceValue(SalesLTAddress, "1318", "1319", Replacer.ReplaceText,
{"AddressLine1"})

Una fila tiene el valor 21318 Lasalle Street en la columna AddressLine1. ¿Cuál será el valor cuando se aplique el paso?`,options:{type:`single`,answers:{A:`1318`,B:`1319`,C:`21318 Lasalle Street`,D:`21319 Lasalle Street`}},answer:`D`,alert:``,explanation:`El argumento replacer determina cómo funciona la coincidencia. Replacer.ReplaceText realiza una búsqueda y un reemplazo de subcadenas dentro del texto; no requiere que toda la celda coincida con oldValue (eso es lo que hace Replacer.ReplaceValue).

La subcadena "1318" se encuentra dentro de "21318 Lasalle Street" y se reemplaza por "1319", lo que da "21319 Lasalle Street".`,incorrects_explanation:`• A: 1318 es el valor antiguo que se busca, no el resultado.
• B: Solo se reemplaza la subcadena coincidente, no todo el contenido de la celda.
• C: Este sería el resultado con Replacer.ReplaceValue (coincidencia del valor completo); con Replacer.ReplaceText se encuentra la subcadena y se reemplaza.`,referencies:`Microsoft Learn – Table.ReplaceValue (https://learn.microsoft.com/en-us/powerquery-m/table-replacevalue)
Microsoft Learn – Replacer.ReplaceText (https://learn.microsoft.com/en-us/powerquery-m/replacer-replacetext)`},153:{question:`Debe crear una visualización para cumplir los requisitos de informes de los jefes de ventas.

¿Cómo debe crear la visualización? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"Tipo de visualización":{1:`Tarjeta (card)`,2:`Gráfico de anillos (donut chart)`,3:`Medidor (gauge)`,4:`Elementos influyentes clave (key influencers)`,5:`KPI`},Indicator:{1:`Date[month]`,2:`Sales[sales_amount]`,3:`Sales[sales_id]`,4:`Targets[sales_target]`,5:`Weekly_Returns[total_returns]`},"Trend axis":{1:`Date[month]`,2:`Sales[sales_amount]`,3:`Sales[sales_id]`,4:`Targets[sales_target]`,5:`Weekly_Returns[total_returns]`},"Target goals":{1:`Date[month]`,2:`Sales[sales_amount]`,3:`Sales[sales_id]`,4:`Targets[sales_target]`,5:`Weekly_Returns[total_returns]`}}},answer:{"Tipo de visualización":`5`,Indicator:`2`,"Trend axis":`1`,"Target goals":`4`},alert:``,explanation:`El caso práctico indica que los jefes de ventas requieren un objeto visual (visual) para analizar el rendimiento de las ventas frente a los objetivos de ventas. El objeto visual KPI está diseñado exactamente para mostrar un valor frente a un objetivo, con una tendencia a lo largo del tiempo.

• Indicator: el valor medido, Sales[sales_amount].
• Trend axis: un campo de tiempo, Date[month], que dibuja la tendencia en el fondo del KPI.
• Target goals: Targets[sales_target], el valor con el que se compara el indicador.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create key performance indicator (KPI) visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-kpi)`},154:{question:`Tiene un sistema de ventas que contiene las tablas que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-154.png

La tabla Date está marcada como tabla de fechas (date table). DateID es del tipo de datos date. Debe crear una medida (measure) del porcentaje de crecimiento anual de las ventas.

¿Qué expresión DAX debe usar?`,options:{type:`single`,answers:{A:`SUM(Sales[sales_amount]) - CALCULATE(SUM(Sales[sales_amount]), SAMEPERIODLASTYEAR('Date'[DateID]))`,B:`(SUM('Sales'[sales_amount]) - CALCULATE(SUM('Sales'[sales_amount]), SAMEPERIODLASTYEAR('Date'[DateID]))) / CALCULATE(SUM('Sales'[sales_amount]), SAMEPERIODLASTYEAR('Date'[DateID]))`,C:`CALCULATE(SUM(Sales[sales_amount]), DATESYTD('Date'[DateID]))`,D:`CALCULATE(SUM(Sales[sales_amount]), SAMEPERIODLASTYEAR('Date'[DateID]))`}},answer:`B`,alert:``,explanation:`Porcentaje de crecimiento = (ventas del período actual − ventas del año anterior) / ventas del año anterior. La opción B implementa exactamente esta fórmula:

(
    SUM ( 'Sales'[sales_amount] )
        - CALCULATE ( SUM ( 'Sales'[sales_amount] ), SAMEPERIODLASTYEAR ( 'Date'[DateID]
) )
)
    / CALCULATE ( SUM ( 'Sales'[sales_amount] ), SAMEPERIODLASTYEAR ( 'Date'[DateID] ) )

En la práctica, se recomienda usar DIVIDE en lugar de / para controlar de forma segura un valor del año anterior que sea cero o esté en blanco.`,incorrects_explanation:`• A: Devuelve la diferencia absoluta respecto al año pasado, no un porcentaje.
• C: Devuelve las ventas del año hasta la fecha; no las compara con el año anterior.
• D: Devuelve solo las ventas del año anterior, que es un componente del cálculo del crecimiento.`,referencies:`Microsoft Learn – SAMEPERIODLASTYEAR function (DAX) (https://learn.microsoft.com/en-us/dax/sameperiodlastyear-function-dax)
Microsoft Learn – DIVIDE function (DAX) (https://learn.microsoft.com/en-us/dax/divide-function-dax)`},155:{question:`Tiene un área de trabajo (workspace) de Microsoft Power BI. Debe conceder a los usuarios las capacidades que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-155-1.png

La solución debe usar el principio de privilegio mínimo (principle of least privilege). ¿Qué rol de usuario debe asignar a cada usuario?

Para responder, arrastre los roles adecuados a los usuarios correctos. Cada rol puede usarse una vez, más de una vez o ninguna.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-155-2.png`,answers:{1:`Admin`,2:`Contributor`,3:`Member`,4:`Viewer`}},answer:{User1:`3`,User2:`2`},alert:``,explanation:`Member es el rol del área de trabajo (workspace) más bajo que puede publicar, anular la publicación y cambiar los permisos de la aplicación (app) del área de trabajo. Los usuarios con el rol Contributor pueden crear y editar contenido, pero no pueden publicar la aplicación (como máximo pueden actualizarla si un administrador delega ese permiso).

Contributor puede publicar informes en el área de trabajo y crear, editar y eliminar contenido como informes y paneles (dashboards). Member concedería más de lo que User2 necesita, y Viewer no puede modificar contenido.`,incorrects_explanation:``,referencies:`Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},156:{question:`Está creando un objeto visual (visual) para mostrar la clasificación de las categorías de productos por ingresos de ventas. La directiva (policy) de seguridad de su empresa establece que no puede enviar datos fuera de su inquilino (tenant) de Microsoft Power BI.

¿Qué enfoque proporciona la mayor variedad de objetos visuales y, al mismo tiempo, cumple la directiva de seguridad?`,options:{type:`single`,answers:{A:`Usar objetos visuales (visuals) predeterminados u objetos visuales personalizados cargados desde un archivo .pbiviz.`,B:`Usar solo objetos visuales (visuals) predeterminados.`,C:`Usar objetos visuales (visuals) predeterminados o cualquier objeto visual personalizado del marketplace.`,D:`Usar objetos visuales (visuals) predeterminados u objetos visuales personalizados certificados.`}},answer:`D`,alert:``,explanation:`Los objetos visuales de Power BI (Power BI visuals) certificados son objetos visuales de AppSource que superaron la revisión de código de Microsoft. Un requisito de la certificación es que el objeto visual no acceda a servicios ni recursos externos (sin solicitudes HTTP/S o WebSocket salientes), por lo que los datos permanecen dentro de Power BI. Por lo tanto, combinar los objetos visuales predeterminados con los objetos visuales personalizados certificados ofrece la mayor variedad sin infringir la directiva (policy).`,incorrects_explanation:`• A: Un archivo .pbiviz puede contener cualquier objeto visual (visual) no certificado, incluido uno que envíe datos a servicios externos.
• B: Es seguro, pero ofrece la selección más limitada, por lo que no es la mayor variedad.
• C: No se garantiza que los objetos visuales no certificados del marketplace eviten las llamadas externas, por lo que pueden infringir la directiva (policy).`,referencies:`Microsoft Learn – Certified Power BI visuals (https://learn.microsoft.com/en-us/power-bi/developer/visuals/power-bi-custom-visuals-certified)
Microsoft Learn – Power BI visuals overview (https://learn.microsoft.com/en-us/power-bi/developer/visuals/power-bi-visuals-concept)`},157:{question:`Tiene varios paneles (dashboards). Debe asegurarse de que, cuando los usuarios examinen los paneles disponibles desde powerbi.com, puedan ver qué paneles contienen información de identificación personal (PII). La solución debe minimizar el esfuerzo de configuración y el impacto en el diseño de los paneles.

¿Qué debe usar?`,options:{type:`single`,answers:{A:`Grupos de Active Directory`,B:`iconos (tiles)`,C:`clasificaciones de datos`,D:`comentarios`}},answer:`C`,alert:``,explanation:`La clasificación de datos de paneles permite que un administrador defina etiquetas de clasificación (por ejemplo, PII) una sola vez en la configuración del inquilino (tenant). Después, los propietarios de los paneles aplican una etiqueta a cada panel (dashboard), y la etiqueta se muestra junto al nombre del panel cuando los usuarios examinan el contenido. Requiere una configuración mínima y no cambia el diseño del panel.

Nota: la clasificación de datos de paneles es una característica heredada; en los inquilinos actuales, las etiquetas de confidencialidad (sensitivity labels) de Microsoft Purview Information Protection cumplen esta función.`,incorrects_explanation:`• A: Los grupos administran los permisos de acceso; no etiquetan el contenido.
• B: Agregar un icono (tile) a cada panel (dashboard) cambia el diseño de todos los paneles y requiere trabajo manual.
• D: Los comentarios sirven para la colaboración y no son visibles al examinar la lista de paneles (dashboards).`,referencies:`Microsoft Learn – Sensitivity labels in Power BI (https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-security-sensitivity-label-overview)`},158:{question:`Tiene un sitio de Microsoft SharePoint Online que contiene varias bibliotecas de documentos. Una de las bibliotecas de documentos contiene informes de fabricación guardados como archivos de Microsoft Excel. Todos los informes de fabricación tienen la misma estructura de datos.

Debe cargar solo los informes de fabricación en una tabla para su análisis. ¿Qué debe hacer en Microsoft Power BI Desktop?`,options:{type:`single`,answers:{A:`Obtener datos de una carpeta de SharePoint Online, escribir la URL del sitio y, a continuación, seleccionar Combine & Load.`,B:`Obtener datos de una lista de SharePoint Online y escribir la URL del sitio. Editar la consulta y filtrar por la ruta de la biblioteca de informes de fabricación.`,C:`Obtener datos de una carpeta de SharePoint Online y escribir la URL del sitio. Editar la consulta y filtrar por la ruta de la biblioteca de informes de fabricación.`,D:`Obtener datos de una lista de SharePoint Online, escribir la URL del sitio y, a continuación, seleccionar Combine & Load.`}},answer:`C`,alert:``,explanation:`El conector SharePoint folder toma la URL del sitio y devuelve los archivos de todas las bibliotecas de documentos del sitio. Para conservar solo los informes de fabricación, abra la consulta en Power Query Editor (Transform Data), filtre la columna Folder Path por la biblioteca de informes de fabricación y, a continuación, combine los archivos.`,incorrects_explanation:`• A: Usar Combine & Load inmediatamente intentaría combinar los archivos de todas las bibliotecas de documentos del sitio, no solo los informes de fabricación.
• B: El conector SharePoint Online list lee elementos de lista, no el contenido de los archivos de una biblioteca de documentos.
• D: Es el conector equivocado y omite el filtro que aísla la biblioteca correcta.`,referencies:`Microsoft Learn – SharePoint folder connector (https://learn.microsoft.com/en-us/power-query/connectors/sharepoint-folder)
Microsoft Learn – Combine files (binaries) in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-combine-binaries)`},159:{question:`Su empresa tiene empleados en 10 estados. Recientemente, la empresa decidió asociar cada estado a una de las tres regiones siguientes: East, West y North.

Tiene un modelo de datos que contiene información de los empleados por estado. El modelo NO incluye información de regiones. Tiene un informe que muestra los empleados por estado.

Debe ver los empleados por región lo más rápido posible. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Crear una nueva agregación (aggregation) que resuma por empleado.`,B:`Crear un nuevo grupo en la columna de estado y establecer Group type en List.`,C:`Crear un nuevo grupo en la columna de estado y establecer Group type en Bin.`,D:`Crear una nueva agregación (aggregation) que resuma por estado.`}},answer:`B`,alert:``,explanation:`Un grupo de tipo List permite seleccionar varios valores de una columna categórica (los estados) y asignarlos a un grupo con nombre (East, West, North). Power BI crea una nueva columna de grupo que puede usarse en los objetos visuales (visuals) inmediatamente, sin cambiar el origen ni Power Query.`,incorrects_explanation:`• A: Las agregaciones (aggregations) resumen datos numéricos; no crean categorías nuevas como regiones.
• C: Los grupos de tipo Bin dividen valores numéricos o de fecha en rangos del mismo tamaño; no pueden agrupar valores de texto como nombres de estados.
• D: Una agregación por estado sigue sin asignar los estados a las regiones.`,referencies:`Microsoft Learn – Use grouping and binning in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-grouping-and-binning)`},160:{question:`Tiene una consulta que devuelve los datos que se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-160-1.png

Debe configurar la consulta para que muestre los datos como se indica en la siguiente ilustración.

image/PL-300/PL-300-options-160-2.png

¿Qué paso debe usar en la consulta?`,options:{type:`single`,answers:{A:`= Table.ExpandListColumn(Table.TransformColumns(Source, {{"classes", Splitter.SplitTextByDelimiter(",", QuoteStyle.None), let itemType = (type nullable text) meta [Serialized.Text = true] in itemType}}), "classes")`,B:`= Table.Unpivot(Source, {"classes"}, "Attribute", "Value")`,C:`= Table.SplitColumn(Source, "classes", Splitter.SplitTextByDelimiter(",", QuoteStyle.None), {"classes.1"})`,D:`= Table.SplitColumn(Source, "classes", Splitter.SplitTextByPositions({0, 10}), {"classes.1"})`}},answer:`A`,alert:``,explanation:`El objetivo es convertir una columna de valores separados por comas en una fila por valor. Esta es la transformación Split Column by Delimiter > Split into Rows, que Power Query genera como dos pasos anidados:

= Table.ExpandListColumn(
    Table.TransformColumns(
        Source,
        {{"classes", Splitter.SplitTextByDelimiter(",", QuoteStyle.None),
          let itemType = (type nullable text) meta [Serialized.Text = true] in
itemType}}
    ),
    "classes"
)

• Table.TransformColumns con Splitter.SplitTextByDelimiter convierte cada valor de texto en una lista.
• Table.ExpandListColumn expande cada lista para que cada elemento obtenga su propia fila, repitiendo el valor de student.`,incorrects_explanation:`• B: Table.Unpivot convierte columnas en filas de atributo/valor; no analiza texto delimitado dentro de una celda.
• C: Table.SplitColumn divide el texto en columnas nuevas, no en filas nuevas.
• D: Divide por posiciones de caracteres en columnas nuevas, lo que no respeta el delimitador (delimiter) ni crea filas.`,referencies:`Microsoft Learn – Split columns by delimiter (https://learn.microsoft.com/en-us/power-query/split-columns-delimiter)
Microsoft Learn – Table.ExpandListColumn (https://learn.microsoft.com/en-us/powerquery-m/table-expandlistcolumn)`},161:{question:`Está modelando datos en una tabla denominada SalesDetail mediante Microsoft Power BI. Debe proporcionar a los usuarios finales acceso a las estadísticas de resumen sobre los datos de SalesDetail. Los usuarios necesitan información sobre la integridad de los datos y las distribuciones de valores.

¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-161.png`,answers:{1:`Especificar la siguiente consulta y, a continuación, cerrar y aplicar: = Table.Distinct(#"SalesDetail")`,2:`Crear un objeto visual (visual) para la tabla de la consulta.`,3:`Crear un parámetro que use una consulta para los valores sugeridos.`,4:`Crear una consulta que use Common Data Service como origen de datos (data source).`,5:`Especificar la siguiente consulta y, a continuación, cerrar y aplicar: = Table.Profile(#"SalesDetail")`,6:`Crear una consulta en blanco (blank query) como origen de datos (data source).`}},answer:[`6`,`5`,`2`],alert:``,explanation:`Table.Profile devuelve una fila por cada columna de la tabla de entrada con estadísticas como Min, Max, Average, StandardDeviation, Count, NullCount y DistinctCount, lo que cubre tanto la integridad (recuentos de valores NULL) como la distribución de valores.

Comience con una consulta en blanco (blank query), escriba la fórmula siguiente y, después, use Close & Apply para que el perfil se convierta en una tabla del modelo. Por último, cree un objeto visual (visual) (por ejemplo, una tabla) sobre esa consulta para que los usuarios finales puedan ver las estadísticas en el informe.

= Table.Profile(#"SalesDetail")`,incorrects_explanation:``,referencies:`Microsoft Learn – Table.Profile (https://learn.microsoft.com/en-us/powerquery-m/table-profile)`},162:{question:`Tiene un conector personalizado que devuelve ID, From, To, Subject, Body y Has Attachments de cada correo electrónico enviado durante el último año. Se devuelven más de 10 millones de registros.

Crea un informe que analiza las redes internas de los empleados en función de a quién envían correos electrónicos. Debe impedir que los destinatarios del informe lean los correos electrónicos analizados. La solución debe minimizar el tamaño del modelo.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Implementar la seguridad de nivel de fila (row-level security, RLS) para que los destinatarios del informe solo puedan ver los resultados basados en los correos electrónicos que enviaron.`,B:`Quitar las columnas Subject y Body durante la importación.`,C:`Desde Model view, establecer las columnas Subject y Body en Hidden.`}},answer:`B`,alert:``,explanation:`El análisis de redes solo necesita From y To. Quitar Subject y Body en Power Query significa que el contenido de los correos electrónicos nunca llega al modelo, por lo que los destinatarios no pueden leerlo, y quitar estas columnas de texto de alta cardinalidad reduce en gran medida el tamaño del modelo para más de 10 millones de filas.`,incorrects_explanation:`• A: RLS filtra filas, no columnas; los usuarios seguirían leyendo Subject y Body de las filas que pueden ver, y el tamaño del modelo no cambia.
• C: Ocultar columnas no es una característica de seguridad (los datos siguen siendo accesibles, por ejemplo, mediante Analyze in Excel) y no reduce el tamaño del modelo.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},163:{question:`Abre una consulta en Power Query Editor. Debe identificar el porcentaje de valores vacíos en cada columna lo más rápido posible.

¿Qué opción de Data Preview debe seleccionar?`,options:{type:`single`,answers:{A:`Show whitespace`,B:`Column profile`,C:`Column distribution`,D:`Column quality`}},answer:`D`,alert:``,explanation:`Column quality (pestaña View) muestra debajo de cada encabezado de columna el porcentaje de valores Valid, Error y Empty, por lo que puede ver el porcentaje de vacíos de todas las columnas a la vez.`,incorrects_explanation:`• A: Show whitespace solo hace visibles los espacios y los saltos de línea en las celdas; no proporciona estadísticas.
• B: Column profile proporciona estadísticas detalladas, pero solo de la única columna seleccionada.
• C: Column distribution muestra los recuentos de valores distintos y únicos, no el porcentaje de valores vacíos.`,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},164:{question:`Está creando un modelo de datos de Microsoft Power BI que tiene las tablas que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-164-1.png

La tabla Products está relacionada con la tabla ProductCategory a través de la columna ProductCategoryID. Debe asegurarse de que puede analizar las ventas por categoría de producto.

¿Cómo debe configurar las relaciones de Products a ProductCategory? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-164-2.png`,answers:{Cardinalidad:{1:`Uno a varios (one-to-many)`,2:`Uno a uno (one-to-one)`,3:`Varios a varios (many-to-many)`},"Dirección del filtro cruzado (cross-filter direction)":{1:`Single`,2:`Both`}}},answer:{Cardinalidad:`1`,"Dirección del filtro cruzado (cross-filter direction)":`1`},alert:``,explanation:`Cada categoría contiene muchos productos, pero cada producto pertenece exactamente a una categoría, por lo que ProductCategory es el lado uno y Products es el lado varios de una relación de uno a varios (one-to-many).

Una dirección del filtro cruzado (cross-filter direction) Single es suficiente: un filtro en ProductCategory fluye a Products, y de Products a Sales a través de la relación Products–Sales existente, por lo que las ventas pueden analizarse por categoría. Both es innecesario y puede introducir ambigüedad y un costo de rendimiento.`,incorrects_explanation:``,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},165:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna.

Tiene un gráfico de barras agrupadas (clustered bar chart) que contiene una medida (measure) denominada Salary como valor y un campo denominado Employee como eje. Salary está presente en los datos como un importe numérico que representa dólares estadounidenses.

Debe crear una línea de referencia (reference line) para mostrar qué empleados están por encima de la mediana salarial.

Solución: Crea una línea constante y establece el valor en .5.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Una línea constante se dibuja en un valor fijo; .5 colocaría la línea en 0.5 dólares estadounidenses, no en la mediana salarial. La solución correcta es agregar una línea Median desde el panel Analytics, que calcula la mediana de los valores de Salary en el objeto visual (visual).`,incorrects_explanation:`• A: Una línea constante en 0.5 es estática y no está relacionada con la mediana de los datos.`,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane)`},166:{question:`Debe crear una visualización que compare los ingresos y los costos a lo largo del tiempo. ¿Qué tipo de visualización debe usar?`,options:{type:`single`,answers:{A:`gráfico de áreas apiladas (stacked area chart)`,B:`gráfico de anillos (donut chart)`,C:`gráfico de líneas (line chart)`,D:`gráfico de cascada (waterfall chart)`}},answer:`C`,alert:``,explanation:`Un gráfico de líneas (line chart) muestra tendencias en un eje de tiempo continuo y puede mostrar varias medidas (measures) como líneas independientes, por lo que los ingresos y los costos pueden compararse directamente período a período.`,incorrects_explanation:`• A: Un gráfico de áreas apiladas (stacked area chart) hace hincapié en el total acumulado y en la composición de las partes respecto al todo, lo que dificulta comparar las dos series (y sumar los costos a los ingresos no tiene sentido).
• B: Un gráfico de anillos (donut chart) muestra las partes de un todo en un único momento, no una serie temporal.
• D: Un gráfico de cascada (waterfall chart) muestra cómo los cambios positivos y negativos forman un total acumulado, no dos tendencias independientes.`,referencies:`Microsoft Learn – Line charts in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-line-chart)
Microsoft Learn – Visualization types in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a)`},167:{question:`Tiene un conjunto de datos (dataset) denominado Pens que contiene las siguientes columnas:

• Item
• Unit Price
• Quantity Ordered

Debe crear una visualización que muestre la relación entre Unit Price y Quantity Ordered. La solución debe resaltar los pedidos que tienen un precio unitario y una cantidad pedida similares.

¿Qué tipo de visualización y qué característica debe usar? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-167.png`,answers:{Visualización:{1:`Un gráfico de columnas (column chart) de Quantity Ordered y Unit Price por año`,2:`Un gráfico de líneas (line chart) de Quantity Ordered y Unit Price por artículo`,3:`Un gráfico de dispersión (scatter plot) de Quantity Ordered y Unit Price por artículo`},Característica:{1:`Automatically find clusters`,2:`Explain the decrease`,3:`Find where the distribution is different`}}},answer:{Visualización:`3`,Característica:`1`},alert:``,explanation:`Un gráfico de dispersión (scatter chart) es el objeto visual (visual) estándar para la relación entre dos variables numéricas: cada artículo se representa en la intersección de su Unit Price y su Quantity Ordered.

La característica Automatically find clusters agrupa los puntos de datos que están cerca entre sí en el gráfico de dispersión, lo que resalta los pedidos con precio unitario y cantidad similares. Explain the decrease y Find where the distribution is different son características de análisis para otros escenarios (cambios en un valor, diferencias de distribución).`,incorrects_explanation:``,referencies:`Microsoft Learn – Scatter, bubble, and dot plot charts in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-scatter)
Microsoft Learn – Automatically find clusters in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-clustering)`},168:{question:`Publica un conjunto de datos de Microsoft Power BI (Microsoft Power BI dataset) en powerbi.com. El conjunto de datos anexa datos de una base de datos Oracle local y de una base de datos Azure SQL mediante una sola consulta.

Tiene acceso de administrador al área de trabajo (workspace) y permiso para usar una puerta de enlace de datos local (on-premises data gateway) existente en la que ya está configurado el origen de datos (data source) de Oracle.

Debe asegurarse de que los datos se actualicen todas las mañanas. La solución debe minimizar el esfuerzo de configuración.

¿Qué dos acciones debe realizar al configurar la actualización programada (scheduled refresh)? Cada respuesta correcta presenta parte de la solución.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Configurar el conjunto de datos (dataset) para que use la puerta de enlace de datos local (on-premises data gateway) existente.`,B:`Implementar una puerta de enlace de datos local (on-premises data gateway) en modo personal.`,C:`Establecer la frecuencia de actualización (refresh) en Daily.`,D:`Configurar el conjunto de datos (dataset) para que use la puerta de enlace (gateway) personal.`}},answer:[`A`,`C`],alert:``,explanation:`El origen de Oracle es local, por lo que el conjunto de datos (dataset) debe asignarse a una puerta de enlace (gateway); ya existe una puerta de enlace empresarial (modo estándar) con el origen de datos (data source) de Oracle, por lo que reutilizarla requiere el menor esfuerzo. Como la consulta combina datos locales y en la nube, el origen de Azure SQL también se actualiza a través de esa puerta de enlace (agregándolo como origen de datos de la puerta de enlace o permitiendo que los orígenes en la nube se actualicen a través de la puerta de enlace).

A continuación, active la actualización programada (scheduled refresh), establezca la frecuencia en Daily y elija una hora de la mañana.`,incorrects_explanation:`• B: Implementar una nueva puerta de enlace (gateway) personal agrega trabajo y es innecesario porque ya hay disponible una puerta de enlace estándar.
• D: Una puerta de enlace en modo personal está vinculada a un solo usuario y no es la opción correcta cuando ya está configurada una puerta de enlace estándar compartida.`,referencies:`Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh)
Microsoft Learn – Merge or append on-premises and cloud data sources (https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-mashup-on-premises-cloud)`},169:{question:`Debe proporcionar a un usuario la capacidad de agregar miembros a un área de trabajo (workspace). La solución debe usar el principio de privilegio mínimo (principle of least privilege).

¿Qué rol debe asignar al usuario?`,options:{type:`single`,answers:{A:`Viewer`,B:`Contributor`,C:`Member`,D:`Admin`}},answer:`C`,alert:``,explanation:`Los usuarios con el rol Member pueden agregar a otros usuarios al área de trabajo (workspace) como Member, Contributor o Viewer. Solo los usuarios con el rol Admin pueden actualizar o eliminar el área de trabajo y agregar o quitar usuarios Admin, por lo que Member es el rol con menos privilegios que puede agregar miembros.`,incorrects_explanation:`• A: Los usuarios con el rol Viewer solo pueden ver el contenido e interactuar con él.
• B: Los usuarios con el rol Contributor pueden crear y editar contenido, pero no pueden administrar el acceso al área de trabajo (workspace).
• D: Admin puede agregar miembros, pero concede más permisos de los necesarios.`,referencies:`Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},170:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna.

Está modelando datos mediante Microsoft Power BI. Parte del modelo de datos es una tabla grande de Microsoft SQL Server denominada Order que tiene más de 100 millones de registros.

Durante el proceso de desarrollo, debe importar una muestra de los datos de la tabla Order.

Solución: Agrega una cláusula WHERE a la instrucción SQL.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`Al conectarse a SQL Server, puede proporcionar una instrucción SQL nativa en las opciones avanzadas del conector. Agregar una cláusula WHERE (por ejemplo, que restrinja a un intervalo de fechas reciente) filtra las filas en el origen, por lo que solo se transfiere e importa un subconjunto de los más de 100 millones de filas. Ese subconjunto es la muestra de desarrollo.`,incorrects_explanation:`• B: Filtrar con una cláusula WHERE en el origen es una forma válida y eficiente de importar solo parte de la tabla.`,referencies:`Microsoft Learn – SQL Server connector (https://learn.microsoft.com/en-us/power-query/connectors/sql-server)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},171:{question:`Su empresa planea separar por completo los recursos de desarrollo y de producción, como conjuntos de datos (datasets), informes y paneles (dashboards), en Microsoft Power BI.

Debe recomendar una estrategia de ciclo de vida de la aplicación. La solución debe minimizar el acceso a los recursos de producción e impedir que los usuarios finales vean los recursos de desarrollo.

¿Qué debe recomendar?`,options:{type:`single`,answers:{A:`Crear los informes de producción en un área de trabajo (workspace) independiente que use un conjunto de datos (dataset) compartido del área de trabajo de desarrollo. Conceder a los usuarios finales acceso al área de trabajo de producción.`,B:`Crear un área de trabajo (workspace) para desarrollo. Desde la nueva área de trabajo, publicar una aplicación (app) para producción.`,C:`Crear un área de trabajo (workspace) para desarrollo y un área de trabajo para producción. Desde el área de trabajo de producción, publicar una aplicación (app).`,D:`En un área de trabajo (workspace), crear copias independientes de los recursos y anexar (append) DEV a los nombres de los recursos copiados. Conceder a los usuarios finales acceso al área de trabajo.`}},answer:`C`,alert:``,explanation:`Las áreas de trabajo (workspaces) independientes para cada fase (stage) del ciclo de vida aíslan por completo el contenido de desarrollo del contenido de producción (así funcionan también las canalizaciones de implementación (deployment pipelines)). Publicar una aplicación (app) desde el área de trabajo de producción da a los usuarios finales acceso solo al contenido seleccionado de la aplicación, sin concederles acceso al área de trabajo, lo que minimiza el acceso a los recursos de producción y mantiene los recursos de desarrollo invisibles para ellos.`,incorrects_explanation:`• A: Los informes de producción dependerían de un conjunto de datos (dataset) del área de trabajo (workspace) de desarrollo, por lo que los recursos no están completamente separados, y los usuarios finales obtienen acceso directo al área de trabajo.
• B: El contenido de desarrollo y el de producción estarían en la misma área de trabajo, por lo que no hay una separación real.
• D: Los usuarios finales tendrían acceso al área de trabajo que contiene los recursos de desarrollo.`,referencies:`Microsoft Learn – Overview of Fabric deployment pipelines (https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines)
Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps)`},172:{question:`Está creando un informe financiero mediante Power BI. Tiene una tabla denominada financials que contiene una columna denominada Date y una columna denominada Sales.

Debe crear una medida (measure) que calcule el cambio relativo de las ventas en comparación con el trimestre anterior. ¿Cómo debe completar la medida? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.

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
)`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-172.png`,answers:{"Box 1":{1:`CALCULATE`,2:`CALCULATETABLE`,3:`DATEADD`,4:`DIVIDE`,5:`FILTER`,6:`FIND`},"Box 2":{1:`CALCULATE`,2:`CALCULATETABLE`,3:`DATEADD`,4:`DIVIDE`,5:`FILTER`,6:`FIND`},"Box 3":{1:`CALCULATE`,2:`CALCULATETABLE`,3:`DATEADD`,4:`DIVIDE`,5:`FILTER`,6:`FIND`}}},answer:{"Box 1":`1`,"Box 2":`3`,"Box 3":`4`},alert:``,explanation:`La medida (measure) completada:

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

• CALCULATE evalúa la suma de las ventas en un contexto de filtro (filter context) modificado.
• DATEADD(..., -1, QUARTER) desplaza las fechas del contexto un trimestre hacia atrás, lo que da las ventas del trimestre anterior.
• DIVIDE calcula (actual − anterior) / anterior y devuelve BLANK de forma segura cuando el trimestre anterior es cero o está en blanco.`,incorrects_explanation:``,referencies:`Microsoft Learn – DATEADD function (DAX) (https://learn.microsoft.com/en-us/dax/dateadd-function-dax)
Microsoft Learn – DIVIDE function (DAX) (https://learn.microsoft.com/en-us/dax/divide-function-dax)
Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)`},173:{question:`En Power BI Desktop, está creando visualizaciones en un informe basado en un conjunto de datos (dataset) importado.

Debe permitir que los usuarios de Power BI exporten los datos resumidos usados para crear las visualizaciones, pero impedir que exporten los datos subyacentes.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Desde Power BI Desktop, configurar las opciones Data Load del archivo actual.`,B:`Desde el servicio Power BI, configurar los permisos del conjunto de datos (dataset).`,C:`Desde Power BI Desktop, configurar las opciones Report settings del archivo actual.`,D:`Desde Power BI Desktop, modificar los permisos del origen de datos (data source).`}},answer:`C`,alert:``,explanation:`El comportamiento de exportación es una configuración de nivel de informe. En Power BI Desktop, vaya a File > Options and settings > Options > Current file > Report settings y, en la sección Export data, elija permitir que los usuarios finales exporten solo los datos resumidos. La configuración se conserva cuando se publica el informe.`,incorrects_explanation:`• A: Las opciones Data Load controlan el comportamiento de la importación (detección de relaciones, fecha y hora automáticas, etc.), no la exportación desde los objetos visuales (visuals).
• B: Los permisos del conjunto de datos (dataset) (Read, Build, Reshare) controlan el acceso al conjunto de datos, no la opción de exportar datos resumidos o subyacentes de un informe.
• D: Los permisos del origen de datos (data source) administran las credenciales y los niveles de privacidad (privacy levels) de los orígenes.`,referencies:`Microsoft Learn – Export data from visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-export-data)`},174:{question:`Tiene un informe de Power BI. El informe contiene visualizaciones que tienen interacciones. Debe identificar qué visualizaciones tardan más en completarse.

¿Qué debe usar?`,options:{type:`single`,answers:{A:`SQL Server Profiler`,B:`Performance Analyzer en Power BI Desktop`,C:`Query Diagnostics en Power BI`,D:`Microsoft Edge DevTools`}},answer:`B`,alert:``,explanation:`Performance Analyzer registra la duración de cada actualización (refresh) de los objetos visuales (visuals) desencadenada por las interacciones del usuario, desglosada en consulta DAX, presentación del objeto visual y otros tiempos. Esto muestra directamente qué objetos visuales son los más lentos.`,incorrects_explanation:`• A: SQL Server Profiler realiza un seguimiento de los eventos del motor; no informa de forma cómoda del tiempo de representación de cada objeto visual (visual).
• C: Query Diagnostics analiza los pasos de Power Query (preparación/actualización de datos), no los objetos visuales del informe.
• D: Las DevTools del explorador no son específicas de Power BI y no desglosan el tiempo de consulta y de representación por objeto visual.`,referencies:`Microsoft Learn – Use Performance Analyzer to examine report element performance (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-performance-analyzer)`},175:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Para su comodidad, el escenario se repite en cada pregunta. Cada pregunta presenta un objetivo y opciones de respuesta diferentes, pero el texto del escenario es exactamente el mismo en cada pregunta de esta serie.

Inicio del escenario repetido.

Tiene una base de datos de Microsoft SQL Server que tiene las tablas que se muestran en la ilustración Database Diagram.

image/PL-300/PL-300-options-175-1.png

Planea desarrollar un modelo de Power BI como se muestra en la ilustración Power BI Model.

image/PL-300/PL-300-options-175-2.png

Planea usar Power BI para importar datos de 2013 a 2015. Product Subcategory[Subcategory] contiene valores NULL.

Fin del escenario repetido.

Implementa el modelo de Power BI. Debe agregar una nueva columna a la tabla Product Subcategory que use la siguiente fórmula.

= if [Subcategory] = null then "NA" else [Subcategory]

¿Qué comando debe usar en Query Editor?`,options:{type:`single`,answers:{A:`Column From Examples`,B:`Custom Column`,C:`Invoke Custom Function`,D:`Conditional Column`}},answer:`D`,alert:``,explanation:`La nueva columna es una regla sencilla de tipo if-then-else: cuando Subcategory es null, devolver "NA"; de lo contrario, devolver el valor de Subcategory. El comando Conditional Column (Add Column > Conditional Column) está diseñado exactamente para esto: se definen la condición (Subcategory igual a null), la salida ("NA") y el valor Else (la columna Subcategory) en un cuadro de diálogo, y Power Query genera precisamente esta expresión if ... then ... else.`,incorrects_explanation:`• A: Column From Examples deduce la lógica a partir de los valores de ejemplo que se escriben; no es la forma de aplicar una regla explícita y conocida.
• B: Una columna personalizada (Custom Column) con la misma expresión M también funcionaría, pero la respuesta esperada es el comando dedicado Conditional Column, que genera esta lógica if-then-else exacta sin escribir código.
• C: Invoke Custom Function aplica una función personalizada existente a cada fila; aquí no interviene ninguna función.`,referencies:`Microsoft Learn – Add a conditional column (https://learn.microsoft.com/en-us/power-query/add-conditional-column)
Microsoft Learn – Add a custom column (https://learn.microsoft.com/en-us/power-query/add-custom-column)
Microsoft Learn – Add a column from examples (https://learn.microsoft.com/en-us/power-query/column-from-example)`},176:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que usan el mismo escenario. Para su comodidad, el escenario se repite en cada pregunta. Cada pregunta presenta un objetivo y opciones de respuesta diferentes, pero el texto del escenario es el mismo en cada pregunta de esta serie.

Tiene una base de datos de Microsoft SQL Server que contiene las siguientes tablas.

image/PL-300/PL-300-options-176.png

Las siguientes columnas contienen información de fecha:

• Date[Month] en el formato mmyyyy
• Date[Date_ID] en el formato ddmmyyyy
• Date[Date_name] en el formato mm/dd/yyyy
• Monthly_returns[Month_ID] en el formato mmyyyy

La tabla Order contiene más de un millón de filas. La tabla Store tiene una relación con la tabla Monthly_returns en la columna Store_ID. Esta es la única relación entre las tablas.

Planea usar Power BI Desktop para crear una solución de análisis para los datos.

Debe crear una relación entre la tabla Monthly_returns y Date[Date_ID]. ¿Qué debe hacer antes de crear la relación?`,options:{type:`single`,answers:{A:`En la tabla Date, crear una nueva columna calculada (calculated column) denominada Month_ID que use el formato yyyydd.`,B:`En la tabla Monthly_returns, crear una nueva columna calculada (calculated column) denominada Date_ID que use el formato ddmmyyyy.`,C:`En la tabla Order, agregar una columna calculada (calculated column) que use la fórmula DAX RELATED(Monthly_returns[Month_ID]).`,D:`En la tabla Date, agregar una columna calculada (calculated column) que use la fórmula DAX RELATED(Monthly_returns[Month_ID]).`}},answer:`B`,alert:``,explanation:`Una relación necesita una columna en cada lado que contenga valores coincidentes. Monthly_returns[Month_ID] tiene granularidad de mes (mmyyyy), mientras que Date[Date_ID] tiene granularidad de día (ddmmyyyy), por lo que los valores nunca coinciden.

Crear una columna calculada (calculated column) en Monthly_returns que convierta cada mes en un valor ddmmyyyy (por ejemplo, el primer día del mes: "01" & Month_ID) proporciona a Monthly_returns una clave con el mismo formato que Date[Date_ID], por lo que se puede crear una relación de varios a uno (many-to-one) con la tabla Date.`,incorrects_explanation:`• A: Una nueva columna en la tabla Date con el formato yyyydd no coincide con Month_ID (mmyyyy) ni proporciona a Monthly_returns una clave compatible.
• C: RELATED solo funciona sobre una relación existente (del lado varios al lado uno); no se puede usar para crear una, y Order no tiene ninguna relación con Monthly_returns.
• D: RELATED requiere una relación existente, que es exactamente lo que falta.`,referencies:`Microsoft Learn – Create and manage relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-create-and-manage-relationships)
Microsoft Learn – Tutorial: Create calculated columns in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-tutorial-create-calculated-columns)`},177:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que usan el mismo escenario. Para su comodidad, el escenario se repite en cada pregunta. Cada pregunta presenta un objetivo y opciones de respuesta diferentes, pero el texto del escenario es el mismo en cada pregunta de esta serie.

Tiene una base de datos de Microsoft SQL Server que contiene las siguientes tablas.

image/PL-300/PL-300-options-177.png

Las siguientes columnas contienen información de fecha:

• Date[Month] en el formato mmyyyy
• Date[Date_ID] en el formato ddmmyyyy
• Date[Date_name] en el formato mm/dd/yyyy
• Monthly_returns[Month_ID] en el formato mmyyyy

La tabla Order contiene más de un millón de filas. La tabla Store tiene una relación con la tabla Monthly_returns en la columna Store_ID. Esta es la única relación entre las tablas.

Planea usar Power BI Desktop para crear una solución de análisis para los datos.

Debe crear una relación entre la tabla Order y la tabla Store en la columna Store_ID. ¿Qué debe hacer antes de crear la relación?`,options:{type:`single`,answers:{A:`En la consulta de la tabla Order, usar la función Table.TransformRows.`,B:`En la consulta de la tabla Store, usar la función Table.TransformRows.`,C:`En la consulta de la tabla Store, usar la función Table.TransformColumnTypes.`,D:`En la consulta de la tabla Order, usar la función Table.TransformColumnTypes.`}},answer:`C`,alert:`En la ilustración, Order.Store_ID y Store.Store_ID ya son ambas Integer (solo Monthly_returns.Store_ID es Varchar), por lo que técnicamente no sería necesario ningún cambio de tipo. Se mantiene la respuesta C (TransformColumnTypes en la tabla Store) porque es la respuesta oficial y la única opción razonable, pero la pregunta es ambigua.`,explanation:`Las columnas usadas en una relación deben tener el mismo tipo de datos. Table.TransformColumnTypes es la función de Power Query que cambia los tipos de datos de las columnas (es lo que genera el paso Data Type / Changed Type); Table.TransformRows transforma las filas en una lista y no se usa para establecer los tipos de columna.

La respuesta esperada es corregir el tipo de la clave en el lado de la dimensión (uno), la tabla Store, para que Store_ID coincida con el tipo usado en el lado Order (varios) antes de crear la relación de uno a varios (one-to-many).`,incorrects_explanation:`• A: Table.TransformRows aplica una función a cada fila y devuelve una lista; no cambia los tipos de datos de las columnas.
• B: Igual que A: Table.TransformRows no es la herramienta para alinear los tipos de datos.
• D: Cambiar el tipo en el lado Order es la alternativa; la respuesta aceptada ajusta en su lugar la clave de Store (dimensión).`,referencies:`Microsoft Learn – Table.TransformColumnTypes (https://learn.microsoft.com/en-us/powerquery-m/table-transformcolumntypes)
Microsoft Learn – Create and manage relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-create-and-manage-relationships)`},178:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Tiene una consulta para una tabla denominada Sales. Sales tiene una columna denominada CustomerID. El tipo de datos de CustomerID es Whole Number.

Actualiza los datos y encuentra varios errores. Descubre que las nuevas entradas de la tabla Sales contienen valores no numéricos.

Debe asegurarse de que los valores no numéricos de la columna CustomerID se establezcan en 0.

Solución: Desde Query Editor, selecciona la columna CustomerID y hace clic en Remove Errors.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Remove Errors elimina las filas completas que contienen un error en la columna seleccionada, por lo que se perderían los registros de ventas en lugar de establecerse CustomerID en 0.

Para cumplir el objetivo, usaría Replace Errors (Transform > Replace Values > Replace Errors) en CustomerID y escribiría 0 como valor de reemplazo.`,incorrects_explanation:`• A: Remove Errors quita filas; no reemplaza los valores de error por 0.`,referencies:`Microsoft Learn – Dealing with errors in Power Query (https://learn.microsoft.com/en-us/power-query/dealing-with-errors)
Microsoft Learn – Replace values and errors (https://learn.microsoft.com/en-us/power-query/replace-values)`},179:{question:`Tiene la siguiente tabla denominada Location.

image/PL-300/PL-300-options-179-1.png

La columna GeoCode representa el país donde se encuentra cada cliente.

Crea una visualización de mapa como se muestra en la ilustración.

image/PL-300/PL-300-options-179-2.png

Debe asegurarse de que el mapa muestre las ubicaciones de los países. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Reemplazar los valores de la columna GeoCode por códigos postales o códigos ZIP.`,B:`Cambiar el nombre de la columna GeoCode a Country.`,C:`Cambiar el nombre de la tabla Location a Country.`,D:`Cambiar Default Summarization de la columna GeoCode.`,E:`Agregar una columna Geoportal a la tabla Location.`,F:`Cambiar Data Type de la columna GeoCode.`}},answer:`B`,alert:``,explanation:`Los códigos de dos letras (CA, AR, MA, SD, PA, NC) son ambiguos: Bing los interpreta como abreviaturas de estados de EE. UU., por lo que todas las burbujas aparecen en Estados Unidos. Se debe indicar a Power BI que los valores son países.

La geocodificación de Bing usa el nombre de la columna (y la categoría de datos (data category)) como indicación. Cambiar el nombre de GeoCode a Country hace que Power BI trate los valores como países (Canadá, Argentina, Marruecos, Sudán, Paraguay...). Establecer Data category de la columna en Country/Region tendría el mismo efecto, pero no está entre las opciones.`,incorrects_explanation:`• A: Los códigos postales cambiarían el nivel de detalle, que dejaría de ser el de países.
• C: El nombre de la tabla no se usa para categorizar la columna para la geocodificación.
• D: El resumen predeterminado controla la agregación (aggregation), no la interpretación geográfica.
• E: No existe ningún tipo de columna 'Geoportal' en Power BI.
• F: El tipo de datos (Text) ya es correcto; el problema es el significado geográfico, no el tipo.`,referencies:`Microsoft Learn – Tips and tricks for Power BI map visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-map-tips-and-tricks)
Microsoft Learn – Specify data categories in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-data-categorization)`},180:{question:`Tiene una tabla que contiene una columna denominada Phone. A continuación se muestra un ejemplo de los datos de la columna Phone.

image/PL-300/PL-300-options-180-1.png

Debe agregar una nueva columna que contenga los datos en el formato nnn-nnn-nnnn.

¿Cómo debe completar la fórmula de Query Editor? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.

= Table.AddColumn(#"Previous Step", "Custom", each Text.[Box 1](Text.[Box 2]([Phone], 12), " ", "-"))`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-180-2.png`,answers:{"Box 1":{1:`Insert`,2:`Remove`,3:`Replace`,4:`ReplaceRange`},"Box 2":{1:`At`,2:`End`,3:`Middle`,4:`Range`}}},answer:{"Box 1":`3`,"Box 2":`2`},alert:``,explanation:`La fórmula completada es:

= Table.AddColumn(#"Previous Step", "Custom",
    each Text.Replace(Text.End([Phone], 12), " ", "-"))

Text.End([Phone], 12) devuelve los últimos 12 caracteres. Para valores como 436-555-0160, esto es la cadena completa; para 1 (11) 500 555-0122 devuelve 500 555-0122.

Text.Replace(..., " ", "-") reemplaza después cada espacio por un guion, lo que convierte 500 555-0122 en 500-555-0122 y deja sin cambios los números que ya tienen el formato correcto.`,incorrects_explanation:``,referencies:`Microsoft Learn – Text.Replace (https://learn.microsoft.com/en-us/powerquery-m/text-replace)
Microsoft Learn – Text.End (https://learn.microsoft.com/en-us/powerquery-m/text-end)`},181:{question:`Está creando un informe de Power BI para analizar los patrones de compra de los consumidores a partir de una tabla denominada Transactions. La tabla Transactions contiene un campo numérico denominado Spend.

Debe incluir un objeto visual (visual) que identifique qué campos tienen el mayor impacto en Spend.

¿Qué tipo de objeto visual debe usar?`,options:{type:`single`,answers:{A:`árbol de descomposición (decomposition tree)`,B:`Q&A`,C:`narración inteligente (smart narrative)`,D:`elementos influyentes clave (key influencers)`}},answer:`D`,alert:``,explanation:`El objeto visual (visual) de IA de elementos influyentes clave (key influencers) analiza una métrica de destino (aquí, el campo numérico Spend) y clasifica los factores (campos) que más influyen en ella, mediante regresión para los destinos continuos. Esto es exactamente "qué campos tienen el mayor impacto en Spend".`,incorrects_explanation:`• A: El árbol de descomposición (decomposition tree) desglosa una medida (measure) por dimensiones para la exploración ad hoc o de causa raíz; no clasifica los factores que impulsan una métrica.
• B: Q&A responde preguntas en lenguaje natural; no realiza análisis de factores determinantes.
• C: La narración inteligente (smart narrative) genera un resumen de texto del informe o de los objetos visuales (visuals); no identifica los factores que influyen.`,referencies:`Microsoft Learn – Create key influencers visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-influencers)
Microsoft Learn – Create and view decomposition tree visuals in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-decomposition-tree)`},182:{question:`Tiene un archivo PBIX que importa varias tablas de una base de datos Azure SQL. Los datos se migrarán a otra base de datos Azure SQL.

Debe cambiar las conexiones del archivo PBIX. La solución debe minimizar el esfuerzo administrativo.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Desde Power Query Editor, modificar el origen de cada consulta.`,B:`Crear un archivo PBIT, abrir el archivo y cambiar los orígenes de datos (data sources) cuando se solicite.`,C:`Desde Power Query Editor, crear nuevas consultas.`,D:`Modificar Data source settings.`}},answer:`D`,alert:``,explanation:`En Power BI Desktop, Transform data > Data source settings enumera los orígenes de datos (data sources) que usa el archivo. Seleccionar el origen de Azure SQL y elegir Change Source permite escribir el nuevo servidor o base de datos una sola vez, y el cambio se aplica a todas las consultas que usan ese origen.`,incorrects_explanation:`• A: Editar el paso Source de cada consulta funciona, pero es repetitivo con varias tablas.
• B: Una plantilla solicita parámetros, no orígenes de datos (data sources), a menos que se hayan incorporado parámetros; agrega pasos innecesarios.
• C: Volver a crear las consultas supone el mayor esfuerzo y puede romper el modelo y los objetos visuales (visuals).`,referencies:`Microsoft Learn – Data sources in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-sources)
Microsoft Learn – Manage data source settings and permissions (https://learn.microsoft.com/en-us/power-query/data-source-settings)`},183:{question:`Tiene un archivo de Microsoft Excel en una carpeta de Microsoft OneDrive. El archivo debe importarse a un conjunto de datos (dataset) de Power BI.

Debe asegurarse de que el conjunto de datos se pueda actualizar en powerbi.com.

¿Qué dos conectores puede usar para conectarse al archivo? Cada respuesta correcta presenta una solución completa.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Text/CSV`,B:`Folder`,C:`Excel Workbook`,D:`SharePoint folder`,E:`Web`}},answer:[`D`,`E`],alert:`El original indicaba C y D. El conector Excel Workbook de Power BI Desktop usa una ruta local (carpeta sincronizada), que requiere una puerta de enlace (gateway) en el servicio; las dos opciones que permiten la actualización (refresh) en la nube son SharePoint folder y Web (URL de OneDrive), por lo que la respuesta correcta es D y E.`,explanation:`Para que el servicio Power BI actualice el conjunto de datos (dataset) sin una puerta de enlace (gateway), la consulta debe apuntar a la ubicación del archivo en la nube en OneDrive, no a una ruta local.

Web: copie la URL del archivo en OneDrive para el trabajo o la escuela (Copy path en Excel, quitando el sufijo ?web=1) y use el conector Web; el servicio lo actualiza como un origen en la nube.

SharePoint folder: OneDrive para el trabajo o la escuela es un sitio personal de SharePoint, por lo que el conector SharePoint folder que apunta a la URL raíz de OneDrive puede localizar el libro y también se puede actualizar en la nube.`,incorrects_explanation:`• A: Text/CSV es para archivos de texto, no para libros de Excel.
• B: El conector Folder lee una ruta local o de red, lo que necesita una puerta de enlace de datos local (on-premises data gateway) para la actualización (refresh).
• C: El conector Excel Workbook de Desktop abre el archivo mediante una ruta de archivo local (sincronizada), por lo que el servicio necesitaría una puerta de enlace para actualizarlo.`,referencies:`Microsoft Learn – Use OneDrive for work or school links in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-use-onedrive-business-links)
Microsoft Learn – SharePoint folder connector (https://learn.microsoft.com/en-us/power-query/connectors/sharepoint-folder)`},184:{question:`Tiene dos archivos CSV denominados Products y Categories.

El archivo Products contiene las siguientes columnas: ProductID, ProductName, SupplierID, CategoryID.

El archivo Categories contiene las siguientes columnas: CategoryID, CategoryName, CategoryDescription.

Desde Power BI Desktop, importa los archivos en Power Query Editor.

Debe crear un conjunto de datos de Power BI (Power BI dataset) que contendrá una única tabla denominada Product. La tabla Product incluirá las siguientes columnas: ProductID, ProductName, SupplierID, CategoryID, CategoryName, CategoryDescription.

¿Cómo debe combinar las consultas y qué debe hacer en la consulta Categories? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-184.png`,answers:{"Combinar las consultas mediante una operación":{1:`Append`,2:`Merge`,3:`Transpose`},"En la consulta Categories":{1:`Eliminar la consulta.`,2:`Deshabilitar la carga de la consulta.`,3:`Excluir la consulta de la actualización (refresh) del informe.`}}},answer:{"Combinar las consultas mediante una operación":`2`,"En la consulta Categories":`2`},alert:``,explanation:`Agregar columnas de categoría a cada fila de producto es una combinación (join) horizontal, que en Power Query es Merge Queries en CategoryID, seguida de la expansión de CategoryName y CategoryDescription. Append apilaría filas, y Transpose intercambia filas y columnas.

La consulta Categories sigue siendo necesaria como origen de la combinación, por lo que no se puede eliminar. Desactivar Enable load la conserva en Power Query, pero impide que se cargue como una segunda tabla, por lo que el conjunto de datos (dataset) contiene solo la tabla Product. Excluirla de la actualización (refresh) del informe seguiría cargando la tabla.`,incorrects_explanation:``,referencies:`Microsoft Learn – Merge queries overview (https://learn.microsoft.com/en-us/power-query/merge-queries-overview)
Microsoft Learn – Query overview in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-query-overview)`},185:{question:`Está generando perfiles de datos mediante Power Query Editor. Tiene una tabla denominada Reports que contiene una columna denominada State. Las métricas de distribución y calidad de los datos de State se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-185-1.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-185-2.png`,answers:{"Hay [opción] valores diferentes en State, incluidos los valores NULL.":{1:`4`,2:`65`,3:`69`,4:`73`},"Hay [opción] valores no NULL que aparecen solo una vez en State.":{1:`4`,2:`65`,3:`69`,4:`73`}}},answer:{"Hay [opción] valores diferentes en State, incluidos los valores NULL.":`3`,"Hay [opción] valores no NULL que aparecen solo una vez en State.":`1`},alert:``,explanation:`La distribución de la columna muestra "69 distinct, 4 unique". En Power Query, el recuento de valores distintos es el número de valores diferentes de la columna, y el valor vacío (null) se cuenta como uno de esos valores, por lo que hay 69 valores diferentes, incluidos los valores NULL.

Unique es el número de valores que aparecen exactamente una vez en la columna; estos son los valores que aparecen solo una vez, por lo que la respuesta es 4. (65 y 73 son distractores.)`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},186:{question:`Tiene un archivo CSV que contiene quejas de usuarios. El archivo contiene una columna denominada Logged. Logged contiene la fecha y la hora en que se produjo cada queja. Los datos de Logged tienen el siguiente formato: 2018-12-31 at 08:59.

Debe poder analizar las quejas por la fecha de registro y usar una jerarquía de fechas (date hierarchy) integrada.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Crear una columna a partir de ejemplos que comience con 2018-12-31.`,B:`Crear una columna a partir de un ejemplo que comience con 2018-12-31 y establecer el tipo de datos de la nueva columna en Date.`,C:`Aplicar la función Parse de las opciones de transformación Date a la columna Logged.`,D:`Agregar una columna condicional que genere 2018 si la columna Logged comienza con 2018 y establecer el tipo de datos de la nueva columna en Whole Number.`}},answer:`B`,alert:`El original indicaba A, pero una columna creada con Column From Examples a partir de una columna de texto sigue siendo de tipo texto y no genera una jerarquía de fechas (date hierarchy). El tipo Date debe establecerse explícitamente, por lo que la respuesta más defendible es B.`,explanation:`Column From Examples puede extraer la parte de la fecha (genera algo como Text.BeforeDelimiter([Logged], " at ")), pero, como la columna de origen es texto, la nueva columna se crea como texto. Una columna de texto no obtiene una jerarquía (hierarchy) automática de fecha y hora.

Establecer el tipo de datos de la nueva columna en Date la convierte en una columna de fecha real, por lo que Power BI puede crear la jerarquía de fechas (date hierarchy) integrada (Year, Quarter, Month, Day).`,incorrects_explanation:`• A: Sin cambiar el tipo de datos, la columna extraída sigue siendo texto, por lo que no hay ninguna jerarquía de fechas (date hierarchy) disponible.
• C: Date > Parse no puede interpretar el texto "2018-12-31 at 08:59" debido a la palabra "at"; devuelve errores.
• D: Una columna de año de tipo número entero no proporciona una jerarquía de fechas y pierde el mes y el día.`,referencies:`Microsoft Learn – Add a column from an example in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-add-column-from-example)
Microsoft Learn – Auto date/time in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-auto-date-time)`},187:{question:`Desde Power BI Desktop, publica un nuevo conjunto de datos (dataset) y un nuevo informe en un área de trabajo (workspace) de Power BI. El conjunto de datos tiene un rol de seguridad de nivel de fila (row-level security, RLS) denominado HR.

Debe asegurarse de que a los miembros del equipo de HR se les aplique RLS cuando vean informes basados en el conjunto de datos.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Desde Power BI Desktop, cambiar la configuración de Row-Level Security.`,B:`Desde Power BI Desktop, importar una tabla que contenga los miembros del equipo de HR.`,C:`Desde powerbi.com, agregar usuarios al rol HR del conjunto de datos (dataset).`,D:`Desde powerbi.com, compartir el conjunto de datos (dataset) con los miembros del equipo de HR.`}},answer:`C`,alert:``,explanation:`Los roles de RLS y sus filtros DAX se definen en Power BI Desktop, pero la pertenencia a los roles se asigna en el servicio Power BI: en el conjunto de datos (dataset), seleccione More options > Security y agregue los usuarios de HR o un grupo de seguridad (security group) al rol HR. Solo entonces se aplica el filtro del rol cuando esos usuarios ven los informes.`,incorrects_explanation:`• A: Desktop define los roles y las reglas; no asigna miembros para el conjunto de datos (dataset) publicado.
• B: Una tabla de usuarios se usa para RLS dinámica, pero los usuarios aún deben agregarse al rol en el servicio.
• D: Compartir concede acceso (Read/Build), pero no asigna usuarios a un rol de RLS.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Row-level security (RLS) guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance)`},188:{question:`Tiene un informe en Power BI denominado report1 que se basa en un conjunto de datos (dataset) compartido.

Debe minimizar el riesgo de filtración de datos de report1. La solución debe impedir que otros informes se vean afectados.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Desactivar Allow recipients to share your dashboard y Allow users to build new content using the underlying datasets para el conjunto de datos (dataset).`,B:`Seleccionar la opción de Export data Allow end users to export both summarized and underlying data from the service or Report Server para el informe.`,C:`Seleccionar la opción de Export data Don't allow end users to export any data from the service or Report Server para el informe.`,D:`Aplicar la seguridad de nivel de fila (row-level security, RLS) al conjunto de datos (dataset) compartido.`}},answer:`C`,alert:``,explanation:`Export data es una configuración de nivel de informe (File > Options and settings > Options > Current file > Report settings, o en la configuración del informe en el servicio). Elegir "Don't allow end users to export any data" bloquea la exportación desde los objetos visuales (visuals) de report1, lo que reduce el riesgo de filtración, mientras que el conjunto de datos (dataset) compartido y los demás informes que lo usan no cambian.`,incorrects_explanation:`• A: Los permisos para compartir y Build son de nivel de conjunto de datos (dataset) y afectarían a todos los informes y usuarios del conjunto de datos compartido.
• B: Permitir la exportación de datos resumidos y subyacentes aumenta el riesgo de filtración.
• D: RLS se define en el conjunto de datos (lo que afecta a todos los informes) y limita qué filas ven los usuarios, no si pueden exportarlas.`,referencies:`Microsoft Learn – Export data from visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-export-data)`},189:{question:`Tiene el modelo de Power BI que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-189.png

Hay cuatro departamentos en la tabla Departments.

Debe asegurarse de que los usuarios solo puedan ver los datos de su departamento correspondiente.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Crear un rol de seguridad de nivel de fila (row-level security, RLS) para cada departamento y, a continuación, definir la pertenencia al rol.`,B:`Crear un parámetro DepartmentID para filtrar la tabla Departments.`,C:`En la tabla ConfidentialData, agregar una medida (measure) calculada que use la función DAX CURRENTGROUP.`,D:`Crear una segmentación de datos (slicer) que filtre Departments en función de DepartmentID.`}},answer:`A`,alert:``,explanation:`Restringir las filas por usuario es seguridad de nivel de fila (row-level security). Cree un rol por departamento con un filtro DAX en Departments (por ejemplo, [DepartmentID] = 1); el filtro se propaga a través de la relación de uno a varios (one-to-many) a ConfidentialData. Después de la publicación, agregue los usuarios de cada departamento a su rol en el servicio Power BI.`,incorrects_explanation:`• B: Un parámetro no es un mecanismo de seguridad; filtra los datos para todos y los autores pueden cambiarlo.
• C: CURRENTGROUP se usa dentro de GROUPBY; no tiene nada que ver con la seguridad basada en usuarios.
• D: Una segmentación de datos (slicer) es un filtro interactivo que los usuarios pueden cambiar o borrar; no protege los datos.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Row-level security (RLS) guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance)`},190:{question:`Planea crear un conjunto de datos de Power BI (Power BI dataset) para analizar la asistencia en una escuela. Los datos procederán de dos vistas independientes denominadas View1 y View2 de una base de datos Azure SQL.

View1 contiene las columnas que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-190-1.png

View2 contiene las columnas que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-190-2.png

Las vistas pueden relacionarse en función de la columna Class ID. Class ID es el identificador único de la clase, el período, el profesor y el año escolar especificados. Por ejemplo, el mismo profesor puede impartir la misma clase durante dos períodos diferentes, pero la clase tendrá un identificador de clase diferente.

Debe diseñar un modelo de datos de esquema en estrella (star schema) con los datos de ambas vistas. La solución debe facilitar el siguiente análisis:

• El recuento de clases que se imparten por período
• El recuento de estudiantes que asisten por período y por día
• El número medio de estudiantes que asisten a una clase cada mes

¿En qué tabla debe incluir los campos Teacher First Name y Period Number? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"Teacher First Name":{1:`Hechos de asistencia`,2:`Dimensión de clase`,3:`Dimensión de profesor`,4:`Hechos de profesor`},"Period Number":{1:`Hechos de asistencia`,2:`Dimensión de clase`,3:`Dimensión de período`,4:`Hechos de período`}}},answer:{"Teacher First Name":`2`,"Period Number":`1`},alert:`El original colocaba Teacher First Name en una "Dimensión de profesor". Como Class ID ya identifica al profesor, el nombre del profesor es un atributo de la clase y debe ir en la dimensión de clase (una opción que también está resaltada en la imagen del área de respuesta). Period Number se mantiene en los hechos de asistencia; este segundo cuadro es discutible (también podría ir en la dimensión de clase).`,explanation:`View1 (Attendance Date, Student ID, Period Number, Class ID) tiene la granularidad de los hechos: una fila por cada estudiante que asiste a una clase en un día. Se convierte en la tabla de hechos (fact table) de asistencia, relacionada con una dimensión de clase creada a partir de View2 en Class ID.

Teacher First Name: Class ID ya identifica al profesor (cada identificador de clase es una clase, un período, un profesor y un año escolar), por lo que los atributos del profesor son atributos descriptivos de la clase y pertenecen a la dimensión de clase. Una dimensión de profesor independiente requeriría un TeacherID en la tabla de hechos o un copo de nieve (snowflake), y unos "Hechos de profesor" no tienen sentido.

Period Number: está presente en View1 con la granularidad de los hechos, por lo que mantenerlo en la tabla de hechos de asistencia permite contar los estudiantes que asisten por período y por día, y contar las clases distintas por período directamente desde la tabla de hechos.`,incorrects_explanation:``,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},191:{question:`Tiene un área de trabajo de Power BI (Power BI workspace) denominada Workspace1 que contiene un conjunto de datos (dataset) denominado DS1 y un informe denominado RPT1.

Un usuario quiere crear un informe con los datos de DS1 y publicar el informe en otra área de trabajo.

Debe proporcionar al usuario el acceso adecuado. La solución debe minimizar el número de permisos de acceso concedidos al usuario.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Compartir RPT1 con el usuario.`,B:`Agregar al usuario como Viewer de Workspace1.`,C:`Agregar al usuario como Member de Workspace1.`,D:`Conceder al usuario el permiso Build para DS1.`}},answer:`D`,alert:``,explanation:`El permiso Build en un conjunto de datos (dataset) permite que un usuario cree contenido nuevo (informes en Desktop o en el servicio, Analyze in Excel) basado en ese conjunto de datos, y el informe puede publicarse en un área de trabajo (workspace) diferente en la que el usuario tenga el rol Contributor o superior. Conceder solo Build en DS1 proporciona exactamente el acceso necesario y nada más en Workspace1.`,incorrects_explanation:`• A: Compartir RPT1 da acceso de lectura al informe, no permiso para crear nuevos informes sobre DS1 (a menos que se agregue Build explícitamente).
• B: El rol Viewer concede acceso de lectura a todo el contenido del área de trabajo (workspace), pero no incluye el permiso Build.
• C: El rol Member concede muchos más permisos de los necesarios (editar, publicar, compartir en Workspace1).`,referencies:`Microsoft Learn – Build permission for shared semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-build-permissions)
Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},192:{question:`Tiene un informe de Microsoft Power BI. El tamaño del archivo PBIX es de 550 MB. Se accede al informe mediante un área de trabajo (workspace) de aplicación (app) en la capacidad (capacity) compartida de powerbi.com.

El informe usa un conjunto de datos (dataset) importado que contiene una tabla de hechos (fact table). La tabla de hechos contiene 12 millones de filas. El conjunto de datos está programado para actualizarse dos veces al día, a las 08:00 y a las 17:00.

El informe es una sola página que contiene 15 objetos visuales (visuals) personalizados y 10 objetos visuales predeterminados.

Los usuarios dicen que el informe tarda en cargar los objetos visuales cuando acceden al informe e interactúan con él.

Debe recomendar una solución para mejorar el rendimiento del informe.

¿Qué debe recomendar?`,options:{type:`single`,answers:{A:`Reemplazar los objetos visuales (visuals) predeterminados por objetos visuales de AppSource.`,B:`Cambiar las medidas (measures) DAX para que usen funciones iteradoras.`,C:`Quitar las columnas no utilizadas de las tablas del modelo de datos.`,D:`Aumentar el número de veces que se actualiza el conjunto de datos (dataset).`}},answer:`C`,alert:``,explanation:`Un modelo de importación de 550 MB es grande para la capacidad (capacity) compartida. Quitar las columnas innecesarias es una de las técnicas de reducción de datos más eficaces: VertiPaq almacena los datos por columna, por lo que menos columnas significa un modelo más pequeño, menos memoria y consultas más rápidas detrás de los objetos visuales (visuals).

(Reducir el número de objetos visuales de la página, especialmente los personalizados, también ayudaría, pero no está entre las opciones.)`,incorrects_explanation:`• A: Los objetos visuales (visuals) de AppSource (personalizados) no son más rápidos que los principales y a menudo son más lentos; la página ya tiene 15.
• B: Los iteradores realizan una evaluación fila por fila y, por lo general, no mejoran el rendimiento respecto a las agregaciones (aggregations) simples.
• D: La frecuencia de actualización (refresh) afecta a la vigencia de los datos, no a la velocidad de consulta o representación que perciben los usuarios.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Optimization guide for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-optimization)`},193:{question:`Tiene un modelo de datos de Power BI que contiene dos tablas denominadas Products y Sales. Existe una relación de uno a varios (one-to-many) entre las tablas.

Tiene un informe que contiene un filtro de nivel de informe para Products.

Debe crear una medida (measure) que devuelva el porcentaje de las ventas totales de cada producto. La medida debe respetar el filtro de nivel de informe al calcular el total.

¿Cómo debe completar la medida DAX? Para responder, arrastre las funciones DAX adecuadas a los destinos correctos. Cada función puede usarse una vez, más de una vez o ninguna. Es posible que deba arrastrar la barra de división entre paneles o desplazarse para ver el contenido.

NOTA: Cada selección correcta vale un punto.

(La imagen del área de respuesta no estaba disponible en el origen. La medida tiene la siguiente estructura.)

Percent of Total =
VAR AllSales =
    [Target 1] (
        SUM ( 'Sales'[Sales] ),
        [Target 2] ( 'Products'[Product] )
    )
RETURN
    DIVIDE ( SUM ( 'Sales'[Sales] ), AllSales )`,options:{type:`draggable`,answers:{1:`ALLSELECTED`,2:`CALCULATE`}},answer:{"Target 1":`2`,"Target 2":`1`},alert:`No se pudo recuperar la imagen del área de respuesta; la estructura de la medida (measure) se ha reconstruido a partir de la respuesta original.`,explanation:`Percent of Total =
VAR AllSales =
    CALCULATE (
        SUM ( 'Sales'[Sales] ),
        ALLSELECTED ( 'Products'[Product] )
    )
RETURN
    DIVIDE ( SUM ( 'Sales'[Sales] ), AllSales )

Se requiere CALCULATE para evaluar la suma en un contexto de filtro (filter context) modificado. ALLSELECTED('Products'[Product]) quita el filtro procedente de la fila de producto actual del objeto visual (visual), pero conserva los filtros aplicados desde fuera del objeto visual, como el filtro de nivel de informe, por lo que el denominador es solo el total de los productos filtrados.

Usar ALL en su lugar ignoraría el filtro de nivel de informe y devolvería el total general de todos los productos.`,incorrects_explanation:``,referencies:`Microsoft Learn – ALLSELECTED function (DAX) (https://learn.microsoft.com/en-us/dax/allselected-function-dax)
Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)`},194:{question:`Recibe datos de ventas anuales que deben incluirse en los informes de Power BI.

Desde Power Query Editor, se conecta al origen de Microsoft Excel que se muestra en la siguiente ilustración. (La imagen de la ilustración no estaba disponible en el origen; muestra una tabla con las columnas Month, MonthNumber y una columna por año, como 2019, 2020 y 2021, que contienen los valores de ventas.)

Debe crear un informe que cumpla los siguientes requisitos:

• Visualice el valor de Sales a lo largo de un período de años y meses
• Agregue una segmentación de datos (slicer) para el mes
• Agregue una segmentación de datos para el año

¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,answers:{1:`Cambiar el nombre de la columna Attribute a Year y el de la columna Value a Sales.`,2:`Seleccionar las columnas Month y MonthNumber.`,3:`Seleccionar Unpivot other columns.`}},answer:[`2`,`3`,`1`],alert:`No se pudieron recuperar las imágenes de la ilustración y de la lista de acciones; la respuesta se basa en el texto original.`,explanation:`El origen tiene un diseño ancho (de tabla cruzada) con una columna por año, que no se puede usar para una segmentación de datos (slicer) de Year ni un eje de tiempo. Se debe anular la dinamización para obtener un diseño largo.

Seleccione las columnas que deben permanecer fijas (Month y MonthNumber) y elija Unpivot Other Columns: cada columna de año se convierte en filas en dos columnas nuevas, Attribute (el año) y Value (las ventas). Unpivot Other Columns también sigue funcionando cuando se agregan nuevas columnas de año.

Por último, cambie el nombre de Attribute a Year y el de Value a Sales para que las columnas puedan usarse de forma significativa en las segmentaciones de datos y los objetos visuales (visuals).`,incorrects_explanation:``,referencies:`Microsoft Learn – Unpivot columns (https://learn.microsoft.com/en-us/power-query/unpivot-column)`},195:{question:`Tiene un informe de Power BI que contiene una página. La página contiene dos gráficos de líneas (line charts) y un gráfico de barras (bar chart).

Debe asegurarse de que los usuarios puedan realizar las siguientes tareas en los tres objetos visuales (visuals):

• Cambiar las medidas (measures) usadas en los objetos visuales.
• Cambiar el tipo de visualización.
• Agregar una leyenda (legend).

La solución debe minimizar el esfuerzo de desarrollo.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Habilitar la personalización para cada objeto visual (visual).`,B:`Crear un marcador (bookmark) para cada combinación aceptable de tipo de visualización, medida (measure) y leyenda (legend) en el gráfico de barras (bar chart).`,C:`Editar las interacciones entre los tres objetos visuales (visuals).`,D:`Habilitar la personalización para el informe.`}},answer:`D`,alert:``,explanation:`Personalize visuals permite que los consumidores del informe cambien el tipo de objeto visual (visual), intercambien medidas (measures) y dimensiones, y agreguen o quiten una leyenda (legend) sin permisos de edición. Activarla una vez en la configuración del informe la habilita para todos los objetos visuales del informe, lo que supone el menor esfuerzo.`,incorrects_explanation:`• A: La configuración por objeto visual (visual) funciona, pero requiere configurar cada objeto visual; la configuración de nivel de informe lo hace en un solo paso.
• B: Los marcadores (bookmarks) para cada combinación son muy laboriosos y solo cubren el gráfico de barras (bar chart).
• C: Edit interactions controla el filtrado y el resaltado cruzados, no el tipo de objeto visual, las medidas (measures) ni las leyendas (legends).`,referencies:`Microsoft Learn – Let users personalize visuals in a report (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-personalize-visuals)`},196:{question:`La tabla Sales contiene registros de ventas por día de los últimos cinco años hasta la fecha de hoy.

Planea crear una medida (measure) que devuelva las ventas totales de marzo de 2021 cuando se seleccione marzo de 2022.

¿Qué expresión DAX debe usar?`,options:{type:`single`,image:`image/PL-300/PL-300-options-196.png`,answers:{A:`TOTALYTD(SUM(Sales[Sales]), dimDate[Date])`,B:`CALCULATE(SUM(Sales[Sales]), SAMEPERIODLASTYEAR(dimDate[Date]))`,C:`SUM(Sales[Sales])`,D:`CALCULATE(SUM(Sales[Sales]), PREVIOUSYEAR(dimDate[Date]))`}},answer:`B`,alert:``,explanation:`SAMEPERIODLASTYEAR devuelve las fechas del contexto de filtro (filter context) actual desplazadas un año hacia atrás, manteniendo la misma granularidad. Con marzo de 2022 seleccionado, devuelve las fechas de marzo de 2021, por lo que CALCULATE suma las ventas de marzo de 2021.`,incorrects_explanation:`• A: TOTALYTD devuelve el total del año hasta la fecha del año actual (enero–marzo de 2022), no el de marzo de 2021.
• C: Una simple SUM devuelve las ventas del período seleccionado (marzo de 2022).
• D: PREVIOUSYEAR devuelve todas las fechas del año anterior, por lo que devolvería todo 2021, no solo marzo de 2021.`,referencies:`Microsoft Learn – SAMEPERIODLASTYEAR function (DAX) (https://learn.microsoft.com/en-us/dax/sameperiodlastyear-function-dax)
Microsoft Learn – PREVIOUSYEAR function (DAX) (https://learn.microsoft.com/en-us/dax/previousyear-function-dax)
Microsoft Learn – TOTALYTD function (DAX) (https://learn.microsoft.com/en-us/dax/totalytd-function-dax)`},197:{question:`Tiene un informe de Power BI llamado Report1 y un panel (dashboard) llamado Dashboard1. Report1 contiene un gráfico de líneas (line chart) llamado Sales by month.

Ancla el objeto visual (visual) Sales by month a Dashboard1.

En Report1, cambia el objeto visual Sales by month a un gráfico de barras (bar chart).

Debe asegurarse de que el gráfico de barras se muestre en Dashboard1.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Editar los detalles del icono (tile) del panel de Dashboard1.`,B:`Seleccionar Refresh visuals para Dashboard1.`,C:`Anclar el gráfico de barras (bar chart) Sales by month a Dashboard1.`,D:`Actualizar el conjunto de datos (dataset) usado por Report1 y Dashboard1.`}},answer:`C`,alert:``,explanation:`Un icono (tile) de panel (dashboard) conserva el tipo de objeto visual (visual) y el formato que tenía cuando se ancló. Sus datos se actualizan, pero cambiar el objeto visual en el informe (de gráfico de líneas (line chart) a gráfico de barras (bar chart)) no actualiza el icono. Para mostrar el gráfico de barras, vuelva a anclar el objeto visual actualizado a Dashboard1 (y quite el icono antiguo si es necesario).`,incorrects_explanation:`• A: Los detalles del icono (tile) solo cambian el título, el subtítulo, el vínculo y opciones similares, no el tipo de objeto visual (visual).
• B: Actualizar los iconos del panel (dashboard) actualiza los datos o la caché, no el tipo de objeto visual.
• D: Una actualización (refresh) del conjunto de datos (dataset) actualiza los datos que se muestran, no el tipo del objeto visual anclado.`,referencies:`Microsoft Learn – Pin a tile to a Power BI dashboard from a report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-pin-tile-from-report)`},198:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Desde Power Query Editor, genera perfiles de los datos que se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-198.png

La columna IoT ID es única para cada fila de la consulta.

Debe analizar los eventos de IoT por hora y día del año. La solución debe mejorar el rendimiento del conjunto de datos (dataset).

Solución: Cambia la columna IoT DateTime al tipo de datos Date.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Convertir IoT DateTime a Date reduce la cardinalidad (mejor compresión), pero descarta la parte de la hora, por lo que los eventos ya no se pueden analizar por hora. No se cumple el requisito analítico.

Una solución que cumple ambos objetivos es dividir la columna en una columna Date y una columna Time (u Hour), lo que conserva la información y reduce la cardinalidad.`,incorrects_explanation:`• A: El tipo Date quita la hora del día, lo que hace imposible el análisis por hora.`,referencies:`Microsoft Learn – Data types in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-types)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},199:{question:`Usa Power BI Desktop para cargar datos de una base de datos de Microsoft SQL Server. Mientras espera a que se carguen los datos, recibe el siguiente error.

image/PL-300/PL-300-options-199.png

Debe resolver el error.

¿Cuáles son dos maneras de lograr el objetivo? Cada respuesta correcta presenta una solución completa.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Dividir las consultas de larga duración en subconjuntos de columnas y usar Power Query para combinar (merge) las consultas.`,B:`Deshabilitar el plegado de consultas (query folding) en las consultas de larga duración.`,C:`Reducir el número de filas y columnas que devuelve cada consulta.`,D:`Usar Power Query para reunir las consultas de larga duración en una sola consulta.`}},answer:[`A`,`C`],alert:``,explanation:`El error es un tiempo de espera agotado de SQL Server: la consulta tarda más que el tiempo de espera del comando permitido. La solución es hacer menos costosa cada consulta que se envía al origen.

Reducir las filas y columnas devueltas (C) disminuye el trabajo y la transferencia de datos por consulta. Dividir una consulta ancha de larga duración en varias consultas que devuelvan cada una un subconjunto de columnas, y combinarlas en Power Query (A), hace que cada consulta al origen sea más corta, de modo que finaliza dentro del tiempo de espera.`,incorrects_explanation:`• B: Deshabilitar el plegado de consultas (query folding) traslada más trabajo a Power Query y recupera más datos, lo que hace que la carga sea más lenta.
• D: Reunir las consultas de larga duración crea una consulta aún más pesada, lo que hace más probable que se agote el tiempo de espera.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Overview of query evaluation and query folding in Power Query (https://learn.microsoft.com/en-us/power-query/query-folding-basics)`},200:{question:`Tiene un archivo CSV que contiene quejas de usuarios. El archivo contiene una columna denominada Logged. Logged contiene la fecha y la hora en que se produjo cada queja. Los datos de Logged tienen el siguiente formato: 2018-12-31 at 08:59.

Debe poder analizar las quejas por la fecha de registro y usar una jerarquía de fechas (date hierarchy) integrada.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Aplicar una transformación para extraer los últimos 11 caracteres de la columna Logged y establecer el tipo de datos de la nueva columna en Date.`,B:`Cambiar el tipo de datos de la columna Logged a Date.`,C:`Dividir la columna Logged usando "at" como delimitador (delimiter).`,D:`Aplicar una transformación para extraer los primeros 11 caracteres de la columna Logged.`}},answer:`C`,alert:``,explanation:`"2018-12-31 at 08:59" no es un formato que Power Query pueda convertir directamente debido a la palabra "at". Split Column by Delimiter con "at" genera una parte de fecha (2018-12-31) y una parte de hora (08:59). Power Query agrega automáticamente un paso Changed Type después de la división y detecta la primera columna como Date, por lo que obtiene la jerarquía de fechas (date hierarchy) integrada.`,incorrects_explanation:`• A: Los últimos 11 caracteres son "at 08:59" más espacios: la parte de la hora, no la fecha.
• B: Cambiar el tipo directamente falla (errores) porque el texto contiene "at".
• D: Extraer los primeros 11 caracteres mantiene la columna como texto (con un espacio final) y no se aplica ningún cambio de tipo de datos, por lo que no hay jerarquía de fechas (date hierarchy).`,referencies:`Microsoft Learn – Split columns by delimiter (https://learn.microsoft.com/en-us/power-query/split-columns-delimiter)
Microsoft Learn – Auto date/time in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-auto-date-time)`},201:{question:`En Power Query Editor, tiene tres consultas denominadas ProductCategory, ProductSubCategory y Product.

Cada Product tiene una ProductSubCategory. No todas las ProductSubCategory tienen una ProductCategory primaria.

Debe combinar (merge) las tres consultas en una sola consulta. La solución debe garantizar el mejor rendimiento en Power Query.

¿Cómo debe combinar las tablas? Para responder, arrastre los tipos de combinación adecuados a las consultas correctas. Cada tipo de combinación puede usarse una vez, más de una vez o ninguna. Es posible que deba arrastrar la barra de división entre paneles o desplazarse para ver el contenido.

NOTA: Cada selección correcta vale un punto.

(La imagen del área de respuesta no estaba disponible en el origen.)`,options:{type:`draggable`,answers:{1:`Inner`,2:`Left outer`}},answer:{"Product combinada con ProductSubCategory":`1`,"ProductSubCategory combinada con ProductCategory":`2`},alert:`No se pudo recuperar la imagen del área de respuesta; las etiquetas de los cuadros se han deducido del texto de la pregunta.`,explanation:`Product → ProductSubCategory: cada producto tiene una subcategoría, por lo que una combinación inner (inner join) devuelve exactamente las mismas filas que una combinación left outer, y la combinación inner es la operación menos costosa.

ProductSubCategory → ProductCategory: algunas subcategorías no tienen categoría primaria. Una combinación inner descartaría esas subcategorías (y sus productos), por lo que se requiere una combinación left outer para conservar todas las filas, con valores NULL para la categoría que falta.`,incorrects_explanation:``,referencies:`Microsoft Learn – Merge queries overview (https://learn.microsoft.com/en-us/power-query/merge-queries-overview)
Microsoft Learn – Inner join (https://learn.microsoft.com/en-us/power-query/merge-queries-inner)
Microsoft Learn – Left outer join (https://learn.microsoft.com/en-us/power-query/merge-queries-left-outer)`},202:{question:`¿Qué debe hacer para abordar los problemas de datos del entorno existente?`,options:{type:`single`,answers:{A:`una columna calculada (calculated column) que use la siguiente fórmula: ABS(Sales[sales_amount])`,B:`una medida (measure) que use la siguiente fórmula: SUMX(FILTER('Sales', 'Sales'[sales_amount] < 0), [sales_amount])`,C:`una medida (measure) que use la siguiente fórmula: SUM(Sales[sales_amount])`,D:`una columna calculada (calculated column) que use la siguiente fórmula: IF(ISBLANK(Sales[sales_amount]), 0, Sales[sales_amount])`}},answer:`B`,alert:``,explanation:`En el caso práctico de Litware, el problema de datos es: "Planea comprobar si hay importes de ventas negativos en los datos de ventas."

La medida (measure) de la opción B filtra la tabla Sales a las filas en las que sales_amount es menor que 0 y las suma con SUMX. Devuelve el total de los importes de ventas negativos (en blanco si no hay ninguno), por lo que puede comprobar si existen valores negativos y dónde, por cualquier dimensión de un informe.`,incorrects_explanation:`• A: ABS convierte los importes negativos en positivos, lo que los oculta en lugar de comprobarlos.
• C: Una simple SUM compensa los importes positivos y negativos entre sí, por lo que no se pueden identificar los valores negativos.
• D: Esta columna solo reemplaza los valores en blanco por 0; no hace nada con los importes negativos.`,referencies:`Microsoft Learn – SUMX function (DAX) (https://learn.microsoft.com/en-us/dax/sumx-function-dax)
Microsoft Learn – FILTER function (DAX) (https://learn.microsoft.com/en-us/dax/filter-function-dax)`},203:{question:`Publica un conjunto de datos (dataset) que contiene datos de una base de datos de Microsoft SQL Server local. El conjunto de datos debe actualizarse diariamente.

Debe asegurarse de que el servicio Power BI pueda conectarse a la base de datos y actualizar el conjunto de datos.

¿Qué cuatro acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.

(La imagen con la lista de acciones no estaba disponible en el origen.)`,options:{type:`sortable`,answers:{1:`Agregar un origen de datos (data source).`,2:`Agregar el propietario del conjunto de datos (dataset) al origen de datos (data source).`,3:`Configurar una actualización programada (scheduled refresh).`,4:`Configurar una puerta de enlace de datos local (on-premises data gateway).`}},answer:[`4`,`1`,`2`,`3`],alert:`No se pudo recuperar la imagen con la lista de acciones; la secuencia se basa en la respuesta original, que es coherente con la documentación.`,explanation:`Desde el servicio Power BI solo se puede acceder a un SQL Server local a través de una puerta de enlace de datos local (on-premises data gateway), por lo que primero debe instalar y configurar (registrar) la puerta de enlace.

A continuación, en la administración de conexiones de la puerta de enlace, agregue la base de datos de SQL Server como origen de datos (data source) (servidor, base de datos y credenciales) y agregue al propietario del conjunto de datos (dataset) como usuario de ese origen de datos para que el conjunto de datos se pueda asignar a él.

Por último, en la configuración del conjunto de datos, asigne el conjunto de datos a la conexión de la puerta de enlace y configure una actualización programada (scheduled refresh) diaria. Una puerta de enlace de datos de red virtual es para orígenes de Azure VNet, no para servidores locales.`,incorrects_explanation:``,referencies:`Microsoft Learn – What is an on-premises data gateway? (https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem)
Microsoft Learn – Manage your data source - SQL Server (https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-enterprise-manage-sql)
Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh)`},204:{question:`Tiene un modelo de datos de Power BI que analiza las ventas de productos a lo largo del tiempo. El modelo de datos contiene las siguientes tablas.

image/PL-300/PL-300-options-204.png

Existe una relación de uno a varios (one-to-many) entre las tablas. La opción auto date/time del modelo de datos está habilitada.

Debe reducir el tamaño del modelo de datos y mantener la capacidad de analizar las ventas de productos por mes y trimestre.

¿Qué dos acciones debe realizar? Cada respuesta correcta presenta parte de la solución. NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Deshabilitar la opción auto date/time.`,B:`Crear una tabla Date y seleccionar Mark as Date Table.`,C:`Crear una relación entre la tabla Date y la tabla Sales.`,D:`Deshabilitar la carga de la tabla Date.`,E:`Quitar la relación entre la tabla Product y la tabla Sales.`}},answer:[`A`,`C`],alert:`El original indicaba B y D, pero deshabilitar la carga de la tabla Date la quitaría del modelo y, si no se desactiva auto date/time, las tablas ocultas de Sales siguen existiendo. La respuesta más defendible es A (desactivar auto date/time) y C (relacionar la tabla Date con Sales); B es una alternativa discutible porque marcar la tabla no la relaciona con Sales.`,explanation:`La tabla Sales tiene tres columnas de tipo Date (Order Date, Ship Date, Delivered Date). Con auto date/time habilitado, Power BI crea una tabla de calendario oculta (con una jerarquía (hierarchy) Year/Quarter/Month/Day) para cada columna de fecha, lo que aumenta el tamaño del modelo. Al deshabilitar la opción auto date/time se quitan todas esas tablas ocultas, y esa es la acción que reduce el tamaño del modelo.

Para seguir analizando las ventas por mes y trimestre, el modelo necesita una única tabla Date explícita que contenga las columnas Month y Quarter y que esté relacionada con la tabla Sales. Crear la relación entre la tabla Date y la tabla Sales es lo que permite que esa tabla filtre las filas de ventas por mes y trimestre.`,incorrects_explanation:`• B: Marcar una tabla como tabla de fechas (date table) solo la valida y deshabilita auto date/time para las columnas propias de esa tabla; las tablas ocultas de las columnas de fecha de Sales permanecen y, sin una relación, la tabla Date sigue sin poder filtrar Sales.
• D: Deshabilitar la carga quitaría la tabla Date del modelo, por lo que se perdería el análisis por mes y trimestre.
• E: Quitar la relación Product–Sales impide el análisis por producto y no reduce el tamaño de forma apreciable.`,referencies:`Microsoft Learn – Auto date/time in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-auto-date-time)
Microsoft Learn – Set and use date tables in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-date-tables)`},205:{question:`Tiene un informe de Power BI que contiene cinco marcadores (bookmarks).

Debe agregar al informe un objeto desde el que los usuarios puedan navegar entre tres marcadores concretos.

¿Cómo debe completar la tarea? Para responder, arrastre las acciones adecuadas a los pasos correctos. Cada acción puede usarse una vez, más de una vez o ninguna. Es posible que deba arrastrar la barra de división entre paneles o desplazarse para ver el contenido. NOTA: Cada selección correcta vale un punto.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-205.png`,answers:{1:`Agregar un botón Bookmark.`,2:`Cambiar la propiedad Bookmark del botón.`,3:`Agrupar los otros dos marcadores (bookmarks).`,4:`Agrupar los tres marcadores (bookmarks).`}},answer:{"Segundo paso":`4`,"Tercer paso":`2`},alert:``,explanation:`De forma predeterminada, un navegador de marcadores (bookmarks) muestra todos los marcadores visibles del informe. Para limitarlo a un subconjunto, primero agrupe los tres marcadores necesarios en el panel Bookmarks.

A continuación, seleccione el navegador de marcadores y, en el panel Format, cambie su propiedad Bookmarks del valor predeterminado All al nuevo grupo. El navegador muestra entonces solo los botones de los tres marcadores de ese grupo.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create page and bookmark navigators (https://learn.microsoft.com/power-bi/create-reports/button-navigators)
Microsoft Learn – Create report bookmarks in Power BI (https://learn.microsoft.com/power-bi/create-reports/desktop-bookmarks)`},206:{question:`Tiene un modelo de Power BI que contiene una tabla denominada Sales y una tabla de fechas (date table) relacionada. Sales contiene una medida (measure) denominada Total Sales.

Debe crear una medida que calcule las ventas totales del mes equivalente del año anterior.

¿Cómo debe completar el cálculo? Para responder, seleccione las opciones adecuadas en el área de respuesta. NOTA: Cada selección correcta vale un punto.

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

CALCULATE evalúa [Total Sales] en un contexto de filtro (filter context) modificado. SAMEPERIODLASTYEAR devuelve las fechas del contexto actual desplazadas un año hacia atrás, por lo que para cada mes devuelve el mismo mes del año anterior.

Las funciones de inteligencia de tiempo (time intelligence) necesitan una referencia a la columna de fecha de la tabla de fechas (date table), que es 'Date'[Date] (no un simple [Date] ni la columna Month).`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/dax/calculate-function-dax)
Microsoft Learn – SAMEPERIODLASTYEAR function (DAX) (https://learn.microsoft.com/dax/sameperiodlastyear-function-dax)`},207:{question:`Tiene un modelo de Power BI que contiene dos tablas denominadas Population y Date. La tabla Population contiene dos columnas denominadas Population Amount y DateKey. DateKey contiene valores de fecha que representan el primer día de un año y se usan para crear una relación de varios a uno (many-to-one) con la tabla Date.

El modelo de Power BI contiene dos medidas (measures) que tienen las siguientes definiciones.

Total Population = SUM ( 'Population'[Population Amount] )
2023 Population = CALCULATE ( [Total Population], 'Date'[Year] = 2023 )

Crea un objeto visual (visual) de tabla que muestra 'Date'[Year] y [2023 Population].

¿Qué mostrará el objeto visual de tabla?`,options:{type:`single`,answers:{A:`una fila por año que contiene valores en blanco para todos los años excepto 2023`,B:`una fila por fecha que contiene el valor de población del año correspondiente repetido en cada fila`,C:`una única fila para el año 2023 que contiene el valor de población relacionado`,D:`una fila por año que contiene el mismo valor repetido para cada año`}},answer:`D`,alert:``,explanation:`El objeto visual (visual) de tabla agrupa por 'Date'[Year], por lo que muestra una fila por año. En cada fila, el argumento de filtro 'Date'[Year] = 2023 de CALCULATE reemplaza el filtro existente en la columna Year que procede del objeto visual.

Por lo tanto, todas las filas evalúan Total Population para 2023 y se repite el mismo valor para cada año.`,incorrects_explanation:`• A: Solo aparecerían valores en blanco si el filtro se agregara con KEEPFILTERS; un predicado de columna simple invalida el filtro de Year.
• B: El objeto visual (visual) está agrupado por Year, no por Date.
• C: La medida (measure) no filtra las filas del objeto visual; se siguen mostrando todos los años.`,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/dax/calculate-function-dax)`},208:{question:`Tiene un informe de Power BI que contiene los objetos visuales (visuals) que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-208.png

Debe modificar la ubicación de cada objeto visual.

¿Qué debe modificar para cada objeto visual?`,options:{type:`single`,answers:{A:`el orden de las capas`,B:`el relleno (padding)`,C:`la posición`,D:`el orden de tabulación (tab order)`}},answer:`C`,alert:``,explanation:`La ubicación de un objeto visual (visual) en el lienzo (canvas) la definen sus coordenadas horizontal y vertical. En el panel Format, en General > Properties, los ajustes de Position (Horizontal y Vertical) establecen esas coordenadas; arrastrar el objeto visual en el lienzo cambia los mismos valores.`,incorrects_explanation:`• A: El orden de las capas controla qué objeto visual (visual) superpuesto queda delante (orden Z), no su ubicación.
• B: El relleno (padding) es el espacio interior entre el borde del objeto visual y su contenido.
• D: El orden de tabulación (tab order) es la secuencia de navegación con el teclado para la accesibilidad.`,referencies:``},209:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados.

Tiene un origen que contiene una columna. La columna contiene datos que distinguen mayúsculas de minúsculas.

Tiene un modelo semántico de Power BI (Power BI semantic model) en modo DirectQuery. Se conecta al modelo y descubre que contiene valores sin definir y errores.

Debe resolver el problema.

Solución: Agrega una clave de índice y normaliza las mayúsculas y minúsculas en el origen de datos (data source).

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:`Pregunta de una serie con redacción ambigua; se mantiene "Sí" porque normalizar las mayúsculas y minúsculas en el origen elimina el conflicto de distinción entre mayúsculas y minúsculas que causa los errores.`,explanation:`El motor de Power BI (VertiPaq/fórmulas) no distingue mayúsculas de minúsculas, mientras que el origen trata valores como "Abc" y "abc" como diferentes. Cuando la columna se usa como clave o columna de agrupación, estos valores entran en conflicto en Power BI, lo que produce valores en blanco (sin definir), errores de clave duplicada y relaciones rotas.

Normalizar las mayúsculas y minúsculas en el origen de datos (data source) elimina los valores en conflicto, y agregar una clave de índice da a cada fila un identificador único que no depende de las mayúsculas y minúsculas. Juntas, ambas acciones resuelven el problema, por lo que la solución cumple el objetivo.`,incorrects_explanation:`• B: La solución elimina en el origen el conflicto de distinción entre mayúsculas y minúsculas, que es la causa raíz de los errores.`,referencies:`Microsoft Learn – DirectQuery model guidance in Power BI Desktop (https://learn.microsoft.com/power-bi/guidance/directquery-model-guidance)`},210:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados.

Tiene un modelo de datos de Power BI que importa una tabla de fechas (date table) y una tabla de ventas desde un origen de datos (data source) de base de datos de Azure SQL. La tabla de ventas tiene las siguientes claves externas (foreign keys) de fecha:

• Due Date
• Order Date
• Delivery Date

Debe permitir el análisis de las ventas a lo largo del tiempo en función de las tres fechas al mismo tiempo.

Solución: Para cada clave externa de fecha, agrega relaciones inactivas (inactive relationships) entre la tabla de ventas y la tabla de fechas.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Las relaciones inactivas (inactive relationships) solo se activan dentro de un cálculo con USERELATIONSHIP, de una en una. Con una única tabla de fechas (date table), un informe no puede segmentar las ventas por fecha de vencimiento, fecha de pedido y fecha de entrega simultáneamente (por ejemplo, filtrar por año de pedido y mostrar a la vez los meses de entrega) y, con todas las relaciones inactivas, ningún análisis por fecha funciona sin medidas (measures) específicas.

Para analizar por las tres fechas al mismo tiempo, use el patrón de dimensión realizadora de roles (role-playing dimension) con tablas de fechas independientes (por ejemplo, las tablas Due Date, Order Date y Delivery Date creadas como copias de la tabla de fechas), cada una con una relación activa con Sales.`,incorrects_explanation:`• A: Las relaciones inactivas (inactive relationships) no pueden filtrar la tabla de ventas por las tres fechas al mismo tiempo.`,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/power-bi/guidance/relationships-active-inactive)`},211:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) que contiene una tabla denominada Table1. Table1 contiene las siguientes columnas:

• WebsiteName
• URL

Debe crear un informe denominado Report1 que contendrá un objeto visual (visual) de tabla. La solución debe cumplir los siguientes requisitos:

• Mostrar el nombre del sitio web.
• Permitir que los usuarios naveguen a la dirección URL del sitio web al seleccionar el nombre del sitio web.

¿Qué debe usar?`,options:{type:`single`,answers:{A:`Inline hierarchy labels`,B:`Data categories`,C:`URL icons`,D:`Conditional formatting`}},answer:`D`,alert:``,explanation:`En un objeto visual (visual) de tabla o matriz (matrix), el formato condicional (conditional formatting) incluye una opción Web URL en Cell elements. Se aplica a la columna WebsiteName y se basa en el campo URL, de modo que el nombre del sitio web se muestra como un vínculo activo que abre la dirección URL correspondiente.`,incorrects_explanation:`• A: Inline hierarchy labels es una opción de presentación de jerarquías (hierarchies) y no tiene nada que ver con los vínculos.
• B: Establecer la categoría de datos (data category) de URL en Web URL hace que se pueda hacer clic en la propia dirección URL, pero no puede mostrar una columna diferente (WebsiteName) como texto del vínculo.
• C: URL icons reemplaza el texto de la dirección URL por un icono de vínculo; no muestra el nombre del sitio web como vínculo.`,referencies:`Microsoft Learn – Apply conditional formatting in tables and matrixes (https://learn.microsoft.com/power-bi/create-reports/desktop-conditional-table-formatting)
Microsoft Learn – Add hyperlinks (URLs) to a table or matrix (https://learn.microsoft.com/power-bi/create-reports/power-bi-hyperlinks-in-tables)`},212:{question:`Tiene un área de trabajo de Power BI (Power BI workspace) que contiene un único informe denominado Sales.

Debe agregar todos los objetos visuales (visuals) de Sales a un panel (dashboard). La solución debe garantizar que los objetos visuales adicionales que se agreguen a la página se agreguen automáticamente al panel.

¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-212.png`,answers:{1:`Abrir el informe Sales.`,2:`Abrir powerbi.com.`,3:`Crear un nuevo informe.`,4:`Anclar la página.`,5:`Anclar cada objeto visual (visual).`,6:`Abrir Power BI Desktop.`}},answer:[`2`,`1`,`4`],alert:`La respuesta original tenía "Abrir Power BI Desktop" como primer paso, lo que contradice su propia explicación. Los paneles (dashboards) solo existen en el servicio, por lo que el primer paso es abrir powerbi.com.`,explanation:`Los paneles (dashboards) solo existen en el servicio Power BI, por lo que se empieza en powerbi.com, no en Power BI Desktop. A continuación, se abre el informe Sales en el área de trabajo (workspace).

Por último, se ancla la página completa del informe como icono (tile) dinámico (Pin to a dashboard / Pin a live page). Un icono de página dinámica muestra la página completa y se actualiza cuando cambia la página del informe, incluidos los objetos visuales (visuals) que se agreguen más adelante. Anclar cada objeto visual no incluiría los objetos visuales agregados después.`,incorrects_explanation:``,referencies:`Microsoft Learn – Pin a report page to a dashboard (https://learn.microsoft.com/power-bi/create-reports/service-dashboard-pin-live-tile-from-report)`},213:{question:`Tiene una aplicación de Power BI (Power BI app) que contiene un informe denominado Report1. Agrega una página nueva a Report1.

Debe asegurarse de que los usuarios puedan ver la página nueva. La solución debe minimizar el esfuerzo administrativo.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Actualizar la audiencia de la aplicación (app).`,B:`Actualizar la aplicación (app).`,C:`Actualizar la información de contacto de la aplicación (app).`,D:`Anular la publicación y crear una aplicación (app) nueva.`}},answer:`B`,alert:``,explanation:`Los cambios realizados en el contenido del área de trabajo (workspace) no son visibles para los consumidores de la aplicación (app) hasta que esta se vuelve a publicar. Al seleccionar Update app en el área de trabajo, se envía la versión más reciente del informe, incluida la página nueva, a las audiencias existentes.`,incorrects_explanation:`• A: Las audiencias controlan quién ve qué contenido; los usuarios ya tienen acceso, pero la página nueva aún no está publicada.
• C: La información de contacto son metadatos de la aplicación (app) y no afecta al contenido.
• D: Volver a crear la aplicación es innecesario y requiere configurar de nuevo el acceso, lo que aumenta el esfuerzo.`,referencies:`Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/power-bi/collaborate-share/service-create-distribute-apps)`},214:{question:`Para el departamento de ventas de su empresa, publica un informe de Power BI y un modelo semántico (semantic model) que importa datos de un archivo de Microsoft Excel ubicado en una carpeta de Microsoft SharePoint. El modelo semántico contiene varias medidas (measures).

Debe crear un informe nuevo de Power BI a partir de los datos existentes que usará muchas de las medidas creadas en el modelo semántico inicial de Power BI. La solución debe minimizar el esfuerzo de desarrollo.

¿Qué tipo de origen de datos (data source) debe usar?`,options:{type:`single`,answers:{A:`un libro de Excel`,B:`una carpeta de SharePoint`,C:`Conjunto de datos de Power BI (Power BI dataset)`,D:`Flujos de datos de Power BI (Power BI dataflows)`}},answer:`C`,alert:``,explanation:`Conectarse al conjunto de datos (dataset) (modelo semántico (semantic model)) de Power BI publicado crea una conexión dinámica (live connection) al modelo existente, por lo que el informe nuevo puede reutilizar sus tablas, relaciones y medidas (measures) sin volver a crear nada.`,incorrects_explanation:`• A: Conectarse al archivo de Excel requiere volver a crear el modelo y todas las medidas (measures).
• B: La carpeta de SharePoint es solo la ubicación del archivo de origen; habría que volver a crear el modelo.
• D: Los flujos de datos (dataflows) proporcionan tablas preparadas, pero no relaciones ni medidas.`,referencies:`Microsoft Learn – Connect to semantic models in the Power BI service from Power BI Desktop (https://learn.microsoft.com/power-bi/connect-data/desktop-report-lifecycle-datasets)`},215:{question:`Crea un informe de Power BI denominado RPT1 que contiene datos de ventas. Los datos contienen 10 millones de filas. RPT1 contiene 15 objetos visuales (visuals) diferentes.

Los usuarios indican que RPT1 tarda en cargarse.

Debe investigar la causa del problema.

¿Qué debe usar?`,options:{type:`single`,answers:{A:`Power Query Editor`,B:`Performance analyzer`,C:`Query Diagnostics`,D:`DAX query view`}},answer:`B`,alert:``,explanation:`Performance analyzer en Power BI Desktop registra cuánto tarda en cargarse cada objeto visual (visual), con el tiempo desglosado en consulta DAX, presentación visual y otros. Identifica qué objetos visuales o medidas (measures) causan la carga lenta de la página y permite copiar las consultas generadas para analizarlas con más detalle.`,incorrects_explanation:`• A: Power Query Editor se usa para dar forma a los datos durante la actualización (refresh), no para medir la representación de los objetos visuales (visuals).
• C: Query Diagnostics analiza los pasos de Power Query (actualización/creación), no el tiempo de carga del informe.
• D: DAX query view ejecuta consultas individuales; no mide todos los objetos visuales de una página.`,referencies:`Microsoft Learn – Use Performance Analyzer to examine report element performance (https://learn.microsoft.com/power-bi/create-reports/desktop-performance-analyzer)`},216:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) que contiene dos tablas denominadas Sales y Forecast. Ambas tablas contienen una columna de fecha.

Debe crear una tabla calculada (calculated table) que abarque el intervalo de fechas de ambas tablas.

¿Cómo debe completar la expresión DAX? Para responder, seleccione las opciones adecuadas en el área de respuesta. NOTA: Cada selección correcta vale un punto.

(La imagen del área de respuesta no está disponible en el origen.)

DateRange =
[Box 1] (
    [Box 2] ( Sales, Sales[Date] ),
    [Box 3] ( Forecast, Forecast[Date] )
)`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`CALENDAR`},"Box 2":{1:`MINX`},"Box 3":{1:`MAXX`}}},answer:{"Box 1":`1`,"Box 2":`1`,"Box 3":`1`},alert:`La imagen del área de respuesta no está disponible; la respuesta se ha reconstruido a partir de la explicación original.`,explanation:`DateRange =
CALENDAR (
    MINX ( Sales, Sales[Date] ),
    MAXX ( Forecast, Forecast[Date] )
)

CALENDAR devuelve una tabla de una sola columna con un conjunto contiguo de fechas entre una fecha de inicio y una fecha de finalización (ambas incluidas). La fecha de inicio es la fecha más antigua de Sales (MINX) y la fecha de finalización es la fecha más reciente de Forecast (MAXX), porque la previsión (forecast) se extiende hacia el futuro más allá de las ventas reales.`,incorrects_explanation:``,referencies:`Microsoft Learn – CALENDAR function (DAX) (https://learn.microsoft.com/dax/calendar-function-dax)
Microsoft Learn – MINX function (DAX) (https://learn.microsoft.com/dax/minx-function-dax)
Microsoft Learn – MAXX function (DAX) (https://learn.microsoft.com/dax/maxx-function-dax)`},217:{question:`Está usando Power BI Desktop para generar perfiles de datos en Power Query Editor.

Debe revisar el porcentaje de errores y el valor máximo de cada columna.

¿Qué opciones debe usar en Power Query Editor? Para responder, arrastre las opciones adecuadas a los requisitos correctos. Cada opción puede usarse una vez, más de una vez o ninguna. Es posible que deba arrastrar la barra de división entre paneles o desplazarse para ver el contenido. NOTA: Cada selección correcta vale un punto.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-217.png`,answers:{1:`Column distribution`,2:`Column profile`,3:`Column quality`,4:`Formula Bar`}},answer:{"Revisar el porcentaje de errores":`3`,"Revisar el valor máximo":`2`},alert:``,explanation:`Column quality muestra, debajo de cada encabezado de columna, el porcentaje de valores Valid, Error y Empty.

Column profile muestra estadísticas detalladas de la columna (recuento, errores, vacíos, distintos, únicos, mínimo, máximo, etc.) y una distribución de valores, por lo que se usa para ver el valor máximo. Column distribution solo muestra los recuentos de valores distintos/únicos y un histograma (histogram), y la barra de fórmulas muestra el código M de un paso.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/power-query/data-profiling-tools)`},218:{question:`Tiene un modelo semántico (semantic model) de Power BI.

Debe crear una medida (measure) que contendrá los ingresos interanuales (YOY). La medida debe contener una proporción del factor de cambio en comparación con los ingresos mensuales del año anterior.

¿Cómo debe completar la fórmula DAX? Para responder, seleccione las opciones adecuadas en el área de respuesta. NOTA: Cada selección correcta vale un punto.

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

SAMEPERIODLASTYEAR recibe solo la columna de fechas y desplaza el período actual (aquí, el mes) un año hacia atrás, de modo que devuelve los ingresos del mismo mes del año anterior. PARALLELPERIOD necesitaría argumentos adicionales, PREVIOUSYEAR devuelve todo el año anterior y NEXTYEAR mira hacia adelante.

DIVIDE calcula (actual − anterior) / anterior y devuelve BLANK de forma segura cuando los ingresos del año anterior son cero o están en blanco.`,incorrects_explanation:``,referencies:`Microsoft Learn – SAMEPERIODLASTYEAR function (DAX) (https://learn.microsoft.com/dax/sameperiodlastyear-function-dax)
Microsoft Learn – DIVIDE function (DAX) (https://learn.microsoft.com/dax/divide-function-dax)`},219:{question:`Usa Power BI Desktop para revisar los datos que se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-219.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico. NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Ha usado [opción] en la tabla Date.":{1:`auto date/time`,2:`relaciones bidireccionales (bidirectional)`,3:`medidas rápidas (quick measures)`},"Configurar el ajuste Mark as date table para la tabla Date quitará [opción].":{1:`la tabla Date`,2:`la jerarquía de fechas (date hierarchy) MonthEndDate de la tabla Date`,3:`la columna MonthStartDate`}}},answer:{"Ha usado [opción] en la tabla Date.":`1`,"Configurar el ajuste Mark as date table para la tabla Date quitará [opción].":`2`},alert:``,explanation:`Las columnas de fecha de la tabla Date (Date, MonthStartDate, MonthEndDate) muestran el icono de jerarquía (hierarchy) que agrega auto date/time: con auto date/time habilitado, Power BI crea una tabla de fechas (date table) oculta y una jerarquía Year/Quarter/Month/Day para cada columna de fecha.

Cuando una tabla se marca como tabla de fechas, Power BI quita las jerarquías de auto date/time (y sus tablas ocultas) de las columnas de fecha de esa tabla, por lo que la jerarquía MonthEndDate desaparece. La tabla en sí y sus columnas se conservan.`,incorrects_explanation:``,referencies:`Microsoft Learn – Auto date/time in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-auto-date-time)
Microsoft Learn – Set and use date tables in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-date-tables)`},220:{question:`Tiene un modelo semántico (semantic model) que se usa con poca frecuencia y se actualiza cada hora.

Recibe una notificación de que la actualización (refresh) se ha deshabilitado por inactividad.

¿Qué dos acciones harán que se reanude la actualización programada (scheduled refresh)? Cada respuesta correcta presenta una solución completa. NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Desde el servicio Power BI, abrir un informe que use el modelo semántico (semantic model).`,B:`Desde el servicio Power BI, abrir un panel (dashboard) que use el modelo semántico (semantic model).`,C:`Habilitar el almacenamiento en caché de consultas (query caching) para el modelo semántico (semantic model).`,D:`Importar el modelo semántico (semantic model) en Microsoft Excel.`,E:`Desde PowerShell, ejecutar el cmdlet Get-PowerBIReport.`}},answer:[`A`,`B`],alert:``,explanation:`En la capacidad (capacity) compartida, Power BI pausa la programación de actualización (refresh) de un modelo semántico (semantic model) cuando ningún usuario ha visitado ningún panel (dashboard) o informe basado en él durante dos meses. Visitar un informe o un panel que use el modelo semántico reanuda la actualización programada (scheduled refresh).`,incorrects_explanation:`• C: El almacenamiento en caché de consultas (query caching) es un ajuste de rendimiento y no cuenta como actividad de usuario.
• D: El desencadenador (trigger) documentado es visitar un informe o un panel (dashboard) en el servicio.
• E: Get-PowerBIReport solo lee los metadatos del informe; no constituye un uso del informe.`,referencies:`Microsoft Learn – Data refresh in Power BI (https://learn.microsoft.com/power-bi/connect-data/refresh-data)
Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/power-bi/connect-data/refresh-scheduled-refresh)`},221:{question:`Tiene un modelo semántico (semantic model) denominado Model1 que contiene las siguientes tablas.

image/PL-300/PL-300-options-221.png

Hay una relación activa entre SaleDate y Date. Hay una relación inactiva (inactive relationship) entre ShippingDate y Date.

Debe crear una medida (measure) nueva que muestre el importe total de las ventas y admita la segmentación por ShippingDate.

¿Cómo debe completar la expresión DAX? Para responder, seleccione las opciones adecuadas en el área de respuesta. NOTA: Cada selección correcta vale un punto.

Sales by ShippingDate =
[Box 1] (
    SUM(Sales[SalesAmount]),
    [Box 2] (Sales[ShippingDate], DateTime[Date])
)`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`CALCULATE`,2:`COMBIN`,3:`MATCHBY`,4:`RANK`},"Box 2":{1:`CROSSFILTER`,2:`FILTER`,3:`PATH`,4:`USERELATIONSHIP`}}},answer:{"Box 1":`1`,"Box 2":`4`},alert:``,explanation:`Sales by ShippingDate =
CALCULATE (
    SUM ( Sales[SalesAmount] ),
    USERELATIONSHIP ( Sales[ShippingDate], DateTime[Date] )
)

USERELATIONSHIP activa la relación inactiva (inactive relationship) entre Sales[ShippingDate] y DateTime[Date] solo para este cálculo. Debe usarse como argumento de filtro de una función como CALCULATE, que evalúa SUM en el contexto de filtro (filter context) modificado.`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/dax/calculate-function-dax)
Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/dax/userelationship-function-dax)`},222:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) que contiene la siguiente tabla denominada Employees.

image/PL-300/PL-300-options-222.png

Un empleado se considera activo si la columna TermDate de ese empleado no contiene ningún valor.

Debe crear una medida (measure) DAX que cuente el número de empleados activos.

¿Cómo debe completar la expresión DAX? Para responder, seleccione las opciones adecuadas en el área de respuesta. NOTA: Cada selección correcta vale un punto.

Actives =
[Box 1] (
    COUNTROWS(Employees),
    [Box 2] ('Employees'[TermDate])
)`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`ALLSELECTED`,2:`CALCULATE`,3:`CALCULATETABLE`,4:`FILTER`},"Box 2":{1:`BLANK`,2:`COUNT`,3:`ISBLANK`,4:`ISEMPTY`}}},answer:{"Box 1":`2`,"Box 2":`3`},alert:``,explanation:`Actives =
CALCULATE (
    COUNTROWS ( Employees ),
    ISBLANK ( 'Employees'[TermDate] )
)

ISBLANK('Employees'[TermDate]) es un filtro booleano que conserva solo las filas sin fecha de baja. CALCULATE aplica ese filtro y COUNTROWS cuenta las filas restantes, es decir, los empleados activos (2 en la muestra).`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/dax/calculate-function-dax)
Microsoft Learn – ISBLANK function (DAX) (https://learn.microsoft.com/dax/isblank-function-dax)`},223:{question:`Tiene un área de trabajo de Fabric (Fabric workspace) denominada Workspace1 que contiene dos informes de Power BI denominados Report1 y Report2. Crea una aplicación (app) del área de trabajo que contiene ambos informes.

Debe asegurarse de que la aplicación cumpla los siguientes requisitos:

• Report1 debe ser visible para todos los usuarios de su organización.
• Report2 debe ser visible solo para un grupo de seguridad (security group) denominado Group1.

¿Qué debe hacer a continuación?`,options:{type:`single`,answers:{A:`Asignar a Group1 el rol Viewer de Workspace1.`,B:`Compartir Report1 con el grupo de seguridad (security group) integrado All users.`,C:`Crear una audiencia y asignar Group1 a la audiencia.`,D:`Permitir el acceso al contenido oculto de la aplicación (app).`}},answer:`C`,alert:``,explanation:`Las audiencias de la aplicación (app) permiten que una única aplicación muestre contenido diferente a grupos diferentes. Configure una audiencia para toda la organización que muestre solo Report1 y cree otra audiencia asignada a Group1 en la que Report2 sea visible (también se puede incluir Report1). Cada audiencia ve solo el contenido habilitado para ella.`,incorrects_explanation:`• A: Un rol del área de trabajo (workspace) da acceso a todo el contenido del área de trabajo y no configura la aplicación (app).
• B: El uso compartido directo es independiente de la aplicación y no restringe Report2 dentro de ella.
• D: Este ajuste permite que los usuarios abran contenido oculto de la aplicación; no restringe Report2 a Group1.`,referencies:`Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/power-bi/collaborate-share/service-create-distribute-apps)`},224:{question:`Tiene un modelo semántico (semantic model) en modo Import que contiene el modelo que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-224.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico. NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Cambiar el ajuste [opción] de las relaciones mejorará el rendimiento de las consultas del informe.":{1:`Cardinalidad`,2:`Cross filter direction`,3:`Assume Referential Integrity`},"El modelo de datos está organizado en [opción].":{1:`esquema en estrella (star schema)`,2:`esquema en copo de nieve (snowflake schema)`,3:`tabla desnormalizada`}}},answer:{"Cambiar el ajuste [opción] de las relaciones mejorará el rendimiento de las consultas del informe.":`2`,"El modelo de datos está organizado en [opción].":`1`},alert:`El original indicaba "Assume Referential Integrity", pero esa opción solo está disponible para relaciones DirectQuery y el modelo es un modelo Import. Las relaciones de la ilustración son bidireccionales (bidirectional), por lo que lo que mejora el rendimiento es cambiar Cross filter direction.`,explanation:`Todas las relaciones de la ilustración son bidireccionales (bidirectional) (flechas dobles). El filtrado bidireccional obliga al motor a propagar los filtros en ambas direcciones y puede producir rutas ambiguas, lo que perjudica el rendimiento de las consultas. Cambiar la dirección del filtro cruzado (cross-filter direction) a Single (dimensión → hechos) mejora el rendimiento.

Assume Referential Integrity solo está disponible para relaciones entre tablas DirectQuery del mismo origen, por lo que no se puede establecer en este modelo Import. La cardinalidad ya es de uno a varios (one-to-many) y es correcta.

La tabla de hechos (fact table) Employee está en el centro y cada tabla de dimensiones (dimension table) (Date, Gender, BU, Ethnicity, etc.) está relacionada directamente con ella, sin cadenas de dimensión a dimensión, por lo que el modelo es un esquema en estrella (star schema).`,incorrects_explanation:``,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Bi-directional relationship guidance (https://learn.microsoft.com/power-bi/guidance/relationships-bidirectional-filtering)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/power-bi/guidance/star-schema)`},225:{question:`Está usando Power BI Desktop para generar perfiles de datos en Power Query Editor. Los datos de la tabla se muestran como en la siguiente ilustración.

image/PL-300/PL-300-options-225.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico. NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Antes de poder transformar la columna de fecha para mostrar solo el día, debe [opción].":{1:`cambiar el tipo de datos.`,2:`usar el comando Parse en la columna.`,3:`usar el comando Replace Values en la columna.`},"Para corregir el error que se muestra en la columna data.Entries.menuAmount, debe [opción].":{1:`cambiar el tipo de datos.`,2:`cambiar el nombre de la columna`,3:`usar Conditional Formatting.`}}},answer:{"Antes de poder transformar la columna de fecha para mostrar solo el día, debe [opción].":`1`,"Para corregir el error que se muestra en la columna data.Entries.menuAmount, debe [opción].":`1`},alert:``,explanation:`La columna de fecha tiene el tipo ABC/123 (Any), por lo que las transformaciones de Date (como extraer el día) no están disponibles. Primero debe cambiar su tipo de datos a Date.

La columna data.Entries.menuAmount se configuró con el tipo Date, por lo que los importes numéricos se convirtieron en fechas (01/01/1900, 02/01/1900) y un valor que no se puede convertir produjo un Error. Cambiar la columna al tipo numérico correcto (Decimal number o Fixed decimal number) corrige el error.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data types in Power Query (https://learn.microsoft.com/power-query/data-types)
Microsoft Learn – Dealing with errors in Power Query (https://learn.microsoft.com/power-query/dealing-with-errors)
Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/power-query/data-profiling-tools)`},226:{question:`Debe crear una medida (measure) DAX en el modelo de datos que solo permita a los usuarios ver las proyecciones en los niveles de granularidad adecuados.

¿Cómo debe completar la medida? Para responder, arrastre los valores adecuados a los destinos correctos. Cada valor puede usarse una vez, más de una vez o ninguna. Es posible que deba arrastrar la barra de división entre paneles o desplazarse para ver el contenido. NOTA: Cada selección correcta vale un punto.

Total Projected Revenue =
[Target 1] (
    NOT ( [Target 2] ( 'Date'[Date] ) ),
    [Target 3] ( Projection[Revenue Projection] )
)`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-226.png`,answers:{1:`AND`,2:`IF`,3:`ISFILTERED`,4:`KEEPFILTERS`,5:`SUM`,6:`SUMX`}},answer:{"Target 1":`2`,"Target 2":`3`,"Target 3":`5`},alert:``,explanation:`Total Projected Revenue =
IF (
    NOT ( ISFILTERED ( 'Date'[Date] ) ),
    SUM ( Projection[Revenue Projection] )
)

Las proyecciones de ingresos se establecen en el nivel mensual, por lo que no deben mostrarse por día. ISFILTERED('Date'[Date]) devuelve TRUE cuando el objeto visual (visual) filtra fechas individuales; NOT lo invierte, de modo que IF devuelve la proyección solo en el nivel de mes, trimestre o año y BLANK en el nivel de día.

SUM recibe una columna, lo que coincide con el argumento de una sola columna; SUMX necesitaría una tabla y una expresión.`,incorrects_explanation:``,referencies:`Microsoft Learn – ISFILTERED function (DAX) (https://learn.microsoft.com/dax/isfiltered-function-dax)
Microsoft Learn – IF function (DAX) (https://learn.microsoft.com/dax/if-function-dax)`},227:{question:`Debe calcular el último día del mes en los datos del balance de situación para asegurarse de que puede relacionar los datos del balance de situación con la tabla Date.

¿Qué tipo de cálculo y qué fórmula debe usar? Para responder, seleccione las opciones adecuadas en el área de respuesta. NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-227.png`,answers:{"Tipo de cálculo":{1:`Una columna calculada (calculated column) DAX`,2:`Una medida (measure) calculada DAX`,3:`Una columna personalizada (custom column) M`},Fórmula:{1:`Date.EndOfMonth(#date([Year], [Month], 1))`,2:`Date.EndOfQuarter(#date([Year], [Month], 1))`,3:`ENDOFQUARTER(DATE('BalanceSheet'[Year],BalanceSheet[Month],1),0)`}}},answer:{"Tipo de cálculo":`3`,Fórmula:`1`},alert:``,explanation:`La relación con la tabla Date necesita una columna física en la tabla del balance de situación, por lo que una medida (measure) no es una opción. De las fórmulas ofrecidas, solo Date.EndOfMonth(#date([Year], [Month], 1)) devuelve el último día del mes; las otras dos devuelven el final del trimestre.

Esa fórmula es de Power Query M (#date genera una fecha a partir de Year, Month y el día 1, y Date.EndOfMonth devuelve el último día del mes), por lo que debe agregarse como columna personalizada (custom column) M en Power Query.`,incorrects_explanation:``,referencies:`Microsoft Learn – Date.EndOfMonth (Power Query M) (https://learn.microsoft.com/powerquery-m/date-endofmonth)
Microsoft Learn – Add a custom column in Power Query (https://learn.microsoft.com/power-query/add-custom-column)`},228:{question:`Debe conceder acceso a los analistas de las unidades de negocio.

¿Qué debe configurar? Para responder, seleccione las opciones adecuadas en el área de respuesta. NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"Permisos necesarios en powerbi.com":{1:`Permisos de acceso a una aplicación (app)`,2:`El rol Member en el área de trabajo (workspace)`,3:`El rol Viewer en el área de trabajo (workspace)`},"Permisos para el conjunto de datos (dataset) de pérdidas y ganancias":{1:`Build`,2:`Delete`,3:`Reshare`}}},answer:{"Permisos necesarios en powerbi.com":`3`,"Permisos para el conjunto de datos (dataset) de pérdidas y ganancias":`1`},alert:`El original indicaba "Permisos de acceso a una aplicación (app)" para powerbi.com. Conceder Build a través de la aplicación lo aplicaría a todos los conjuntos de datos (datasets) de la aplicación (incluido el balance de situación), lo que no está permitido; el rol Viewer del área de trabajo (workspace) + Build solo en el conjunto de datos de pérdidas y ganancias cumple todos los requisitos. Esta pregunta es objeto de debate.`,explanation:`Los analistas deben ver todo el contenido que ve la junta directiva, no deben poder compartir los informes trimestrales y sus propios informes no deben acabar en el paquete de la junta directiva. El rol Viewer del área de trabajo (workspace) da acceso de lectura a los informes sin la capacidad de editar, publicar en el área de trabajo ni volver a compartir contenido, por lo que los analistas no pueden agregar informes al paquete trimestral. RLS en el conjunto de datos (dataset) de pérdidas y ganancias sigue restringiéndolos a su unidad de negocio.

El permiso Build en el conjunto de datos de pérdidas y ganancias permite a los analistas crear sus propios informes a partir de ese conjunto de datos (en sus propias áreas de trabajo). Conceder Build solo en ese conjunto de datos también respeta el requisito de que los analistas no deben crear informes a partir de los datos del balance de situación; el acceso a la aplicación (app) con "allow build" concedería Build en todos los conjuntos de datos de la aplicación. El rol Member permitiría editar, publicar y compartir, y Reshare o Delete no son necesarios.`,incorrects_explanation:``,referencies:`Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/power-bi/collaborate-share/service-roles-new-workspaces)
Microsoft Learn – Build permission for shared semantic models (https://learn.microsoft.com/power-bi/connect-data/service-datasets-build-permissions)`},229:{question:`Debe recomendar una estrategia para definir de forma coherente los datos de unidad de negocio, departamento y categoría de producto y hacer que los datos se puedan usar en todos los informes.

¿Qué debe recomendar?`,options:{type:`single`,answers:{A:`Crear un conjunto de datos (dataset) compartido para cada entidad estandarizada.`,B:`Crear flujos de datos (dataflows) para los datos estandarizados y hacer que los flujos de datos estén disponibles para su uso en todos los conjuntos de datos (datasets) importados.`,C:`Para cada informe, crear y usar un único conjunto de datos (dataset) compartido que contenga los datos estandarizados.`,D:`Para las tres entidades, crear exportaciones de los datos del modelo de Power BI a Excel y almacenar los datos en Microsoft OneDrive para que otros los usen como origen.`}},answer:`B`,alert:``,explanation:`Contoso quiere que se use una lógica común para unidades de negocio, productos y departamentos en todos los informes, incluidos, entre otros, los informes de la junta directiva. Los flujos de datos (dataflows) centralizan esa preparación de datos en el servicio Power BI; todos los autores de conjuntos de datos (datasets) pueden importar las mismas entidades estandarizadas, por lo que las definiciones son coherentes en todas partes y se mantienen en un solo lugar.`,incorrects_explanation:`• A: Los conjuntos de datos (datasets) independientes por entidad no se pueden combinar en otros modelos y fragmentan la solución.
• C: Un solo conjunto de datos para todos los informes mezclaría datos no relacionados (p. ej., balance de situación y pérdidas y ganancias) que tienen requisitos de seguridad diferentes.
• D: Las exportaciones manuales a Excel son estáticas, propensas a errores y requieren mantenimiento manual.`,referencies:`Microsoft Learn – Introduction to dataflows and self-service data prep (https://learn.microsoft.com/power-bi/transform-model/dataflows/dataflows-introduction-self-service)`},230:{question:`Una vez creado el conjunto de datos (dataset) de pérdidas y ganancias, ¿qué cuatro acciones debe realizar en secuencia para asegurarse de que los analistas de las unidades de negocio vean los datos de pérdidas y ganancias adecuados?

Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-230.png`,answers:{1:`Desde powerbi.com, asignar a los analistas el rol Contributor en el área de trabajo (workspace).`,2:`Desde powerbi.com, agregar miembros a los roles.`,3:`Desde Power BI Desktop, agregar una expresión DAX de filtro de tabla a los roles.`,4:`Desde Power BI Desktop, crear cuatro roles.`,5:`Desde Power BI Desktop, publicar el conjunto de datos (dataset) en powerbi.com.`}},answer:[`4`,`3`,`5`,`2`],alert:``,explanation:`Este es el flujo de trabajo estándar de seguridad de nivel de fila (row-level security): en Power BI Desktop, cree un rol por unidad de negocio (cuatro roles) y agregue una expresión DAX de filtro de tabla a cada rol. A continuación, publique el conjunto de datos (dataset) y, en el servicio Power BI, asigne los analistas (o sus grupos) a los roles en la configuración de Security del conjunto de datos.

Dar a los analistas el rol Contributor les permitiría editar contenido y eludir RLS, porque RLS no se aplica a los roles Admin, Member o Contributor.`,incorrects_explanation:``,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/fabric/security/service-admin-row-level-security)`},231:{question:`¿Cuál es el número mínimo de conjuntos de datos (datasets) y modos de almacenamiento (storage modes) necesarios para admitir los informes?`,options:{type:`single`,answers:{A:`dos conjuntos de datos (datasets) importados`,B:`un único conjunto de datos (dataset) de DirectQuery`,C:`dos conjuntos de datos (datasets) de DirectQuery`,D:`un único conjunto de datos (dataset) importado`}},answer:`A`,alert:`El original indicaba "un único conjunto de datos (dataset) importado". Dado que los analistas deben poder crear informes con los datos de pérdidas y ganancias, pero NO con los datos del balance de situación, y que el permiso Build se concede por conjunto de datos, se necesitan dos conjuntos de datos importados.`,explanation:`Los datos del balance de situación no están relacionados con los datos de pérdidas y ganancias (salvo por las fechas) y tienen requisitos de seguridad diferentes: los analistas deben poder crear informes nuevos a partir del conjunto de datos (dataset) de pérdidas y ganancias, pero NO deben poder crear informes nuevos con los datos del balance de situación. El permiso Build se concede por conjunto de datos, por lo que los dos grupos de datos deben estar en conjuntos de datos independientes.

Ambos conjuntos de datos deben usar el modo Import: los volúmenes de datos son pequeños, los informes solo deben actualizarse a diario (antes de las 5 AM) y los datos del balance de situación de Business Central y la lista de SharePoint se importan. Import ofrece el mejor rendimiento con la actualización programada (scheduled refresh).`,incorrects_explanation:`• B: Un único conjunto de datos (dataset) daría a los analistas acceso Build a los datos del balance de situación, y DirectQuery es innecesario para datos que se actualizan a diario.
• C: DirectQuery no es necesario; los datos solo tienen que estar al día antes de las 5 AM de cada día.
• D: Con un único conjunto de datos, el permiso Build para los datos de pérdidas y ganancias también permitiría crear informes sobre los datos del balance de situación, lo que no está permitido.`,referencies:`Microsoft Learn – Semantic model modes in the Power BI service (https://learn.microsoft.com/power-bi/connect-data/service-dataset-modes-understand)
Microsoft Learn – Build permission for shared semantic models (https://learn.microsoft.com/power-bi/connect-data/service-datasets-build-permissions)`},232:{question:`¿Qué expresión DAX debe usar para obtener los saldos finales en los informes del balance de situación?`,options:{type:`single`,answers:{A:`CALCULATE ( SUM ( BalanceSheet[BalanceAmount] ), DATESQTD ( 'Date'[Date] ) )`,B:`CALCULATE ( SUM ( BalanceSheet[BalanceAmount] ), LASTDATE ( 'Date'[Date] ) )`,C:`FIRSTNONBLANK ( 'Date'[Date], SUM ( BalanceSheet[BalanceAmount] ) )`,D:`CALCULATE ( MAX ( BalanceSheet[BalanceAmount] ), LASTDATE ( 'Date'[Date] ) )`}},answer:`B`,alert:``,explanation:`La tabla del balance de situación contiene el saldo final de cada cuenta por mes, relacionado con la tabla Date en el último día del mes. Los saldos son semiaditivos: deben sumarse entre cuentas, pero no a lo largo del tiempo.

LASTDATE('Date'[Date]) devuelve la última fecha del contexto de filtro (filter context) actual (p. ej., el último día del trimestre) y CALCULATE evalúa SUM de BalanceAmount solo para esa fecha, lo que devuelve el saldo final del período para todas las cuentas.`,incorrects_explanation:`• A: DATESQTD suma todos los saldos mensuales del trimestre hasta la fecha, lo que contabiliza los saldos más de una vez.
• C: FIRSTNONBLANK devuelve una fecha (la primera con datos), no un importe de saldo.
• D: MAX devuelve el mayor saldo de una sola cuenta en el último día en lugar del total de todas las cuentas.`,referencies:`Microsoft Learn – LASTDATE function (DAX) (https://learn.microsoft.com/dax/lastdate-function-dax)
Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/dax/calculate-function-dax)`},233:{question:`¿Qué dos tipos de visualizaciones se pueden usar en los informes del balance de situación para cumplir los objetivos de los informes? Cada respuesta correcta presenta parte de la solución.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`un gráfico de líneas (line chart) que muestre los saldos por trimestre filtrados por las categorías de cuenta que son pasivos a largo plazo`,B:`un gráfico de columnas agrupadas (clustered column chart) que muestre los saldos por fecha (eje X) y categoría de cuenta (leyenda (legend)) sin filtros`,C:`un gráfico de columnas agrupadas (clustered column chart) que muestre los saldos por trimestre filtrados por las categorías de cuenta que son pasivos a largo plazo`,D:`un gráfico circular (pie chart) que muestre los saldos por categoría de cuenta sin filtros`,E:`un gráfico de cinta (ribbon chart) que muestre los saldos por trimestre y las cuentas en la leyenda (legend)`}},answer:[`A`,`C`],alert:`El original indicaba A y E. El objetivo es mostrar el cambio en los pasivos a largo plazo en comparación con el trimestre anterior; tanto el gráfico de líneas (line chart) como el gráfico de columnas agrupadas (clustered column chart) por trimestre y filtrados por pasivos a largo plazo lo hacen, mientras que el gráfico de cinta (ribbon chart) con todas las cuentas no se centra en ello. Respuesta corregida: A y C.`,explanation:`El objetivo del balance de situación que determina la elección del objeto visual (visual) es "los cambios en los pasivos a largo plazo con respecto al trimestre anterior". Para mostrarlo, el objeto visual debe representar los saldos por trimestre y filtrarse por las categorías de cuenta de pasivos a largo plazo, de modo que cada trimestre se pueda comparar con el anterior.

Tanto un gráfico de líneas (line chart) (A) como un gráfico de columnas agrupadas (clustered column chart) (C) con el trimestre en el eje y un filtro de pasivos a largo plazo muestran claramente ese cambio de un trimestre a otro. Dado que el balance de situación contiene saldos de fin de mes, el valor trimestral debe ser el saldo final del trimestre (por ejemplo, una medida (measure) basada en la última fecha del período), no una suma de meses.`,incorrects_explanation:`• B: Representar los saldos por fecha para todas las categorías de cuenta sin filtros no aísla los pasivos a largo plazo y produce un gráfico recargado.
• D: Un gráfico circular (pie chart) muestra las partes de un todo en un momento dado; no puede mostrar el cambio con respecto al trimestre anterior.
• E: Un gráfico de cinta (ribbon chart) destaca los cambios de clasificación entre categorías; con todas las cuentas en la leyenda (legend) no se centra en los pasivos a largo plazo, y la clasificación no es el objetivo del informe.`,referencies:`Microsoft Learn – Line charts in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-line-chart)
Microsoft Learn – Visualization types in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a)`},234:{question:`¿Cómo debe distribuir los informes a la junta directiva? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-234.png`,answers:{"Conceder acceso mediante":{1:`El uso compartido de informes individuales`,2:`El uso de la pertenencia a un área de trabajo (workspace)`,3:`El uso de una aplicación (app)`},"Conceder acceso a":{1:`Una lista de distribución dinámica`,2:`Un grupo de seguridad (security group) habilitado para correo`,3:`Correos electrónicos de usuarios individuales`}}},answer:{"Conceder acceso mediante":`3`,"Conceder acceso a":`2`},alert:``,explanation:`La junta directiva necesita un único paquete de informes con navegación personalizada y vínculos a información complementaria, y el mantenimiento del acceso debe ser mínimo. Una aplicación de Power BI (Power BI app) agrupa los informes y paneles (dashboards) de un área de trabajo (workspace) en un solo paquete y admite navegación personalizada y vínculos, por lo que es el método de distribución adecuado.

El caso práctico indica que se usa un grupo de seguridad (security group) habilitado para correo para compartir información con la junta directiva. Conceder a ese grupo la audiencia de la aplicación significa que los cambios en la junta directiva se gestionan actualizando la pertenencia al grupo en Microsoft Entra ID, sin tocar los permisos de Power BI. Las listas de distribución dinámicas no se pueden usar para compartir, y los correos electrónicos individuales aumentan el mantenimiento.`,incorrects_explanation:``,referencies:`Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps)
Microsoft Learn – Share Power BI reports and dashboards with coworkers and others (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-share-dashboards)`},235:{question:`Debe asegurarse de que los datos se actualicen para cumplir los requisitos de los informes. La solución debe minimizar el esfuerzo de configuración.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Desde cada informe en powerbi.com, seleccionar Refresh visuals.`,B:`Desde Power BI Desktop, descargar el archivo PBIX y actualizar los datos.`,C:`Configurar una actualización programada (scheduled refresh) sin usar una puerta de enlace de datos local (on-premises data gateway).`,D:`Configurar una actualización programada (scheduled refresh) mediante una puerta de enlace de datos local (on-premises data gateway).`}},answer:`C`,alert:``,explanation:`Los informes deben estar actualizados antes de las 5 AM de cada día con un esfuerzo manual mínimo. Los orígenes son una base de datos de Azure SQL con un punto de conexión (endpoint) público y Microsoft Dynamics 365 Business Central, ambos servicios en la nube a los que el servicio Power BI puede acceder directamente.

Una actualización programada (scheduled refresh) configurada en el servicio Power BI se ejecuta automáticamente todos los días y, dado que no interviene ningún origen local, no se requiere ninguna puerta de enlace (gateway). Esta es la configuración de menor esfuerzo que cumple el requisito.`,incorrects_explanation:`• A: Refresh visuals solo vuelve a consultar el modelo semántico (semantic model) ya cargado; no importa datos nuevos de los orígenes y es manual.
• B: Actualizar en Power BI Desktop y volver a publicar es un proceso manual y repetitivo.
• D: Una puerta de enlace (gateway) solo es necesaria para orígenes locales (o de red privada); instalar y mantener una agrega un esfuerzo innecesario.`,referencies:`Microsoft Learn – Data refresh in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)
Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh)`},236:{question:`Debe crear la relación entre la lista de productos y los resultados de ingresos. La solución debe minimizar el tiempo que se tarda en representar los objetos visuales (visuals).

¿Qué debe establecer como cardinalidad de la relación?`,options:{type:`single`,answers:{A:`Uno a uno (one-to-one)`,B:`Varios a uno (many-to-one)`,C:`Uno a varios (one-to-many)`,D:`Varios a varios (many-to-many)`}},answer:`C`,alert:`Las opciones B (varios a uno (many-to-one)) y C (uno a varios (one-to-many)) describen la misma relación vista desde cada lado; se mantiene C porque la pregunta nombra primero la lista de productos (el lado 'uno').`,explanation:`La lista de productos contiene una fila por producto (una tabla de dimensiones (dimension table)), mientras que los resultados de ingresos se proporcionan en el nivel de fecha y producto, por lo que cada producto aparece muchas veces (una tabla de hechos (fact table)). Leída desde la lista de productos hacia los resultados de ingresos, la relación es de uno a varios (one-to-many).

Una relación normal de uno a varios entre una tabla de dimensiones y una de hechos es la base de un esquema en estrella (star schema) y es el tipo de relación más eficiente para el motor VertiPaq, lo que minimiza el tiempo de representación de los objetos visuales (visuals).`,incorrects_explanation:`• A: Cada producto tiene muchas filas de ingresos, por lo que la relación no es de uno a uno (one-to-one).
• B: Varios a uno (many-to-one) describe la misma relación leída desde los resultados de ingresos hacia la lista de productos; dado el orden en que se nombran las tablas en la pregunta, uno a varios (one-to-many) es la respuesta esperada.
• D: Las relaciones de varios a varios (many-to-many) son más lentas y solo se necesitan cuando ninguno de los lados tiene valores únicos, lo que no ocurre aquí.`,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
Microsoft Learn – One-to-many relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-one-to-many)`},237:{question:`Debe diseñar el modelo de datos para cumplir los requisitos de los informes.

¿Qué debe hacer en Power BI Desktop?`,options:{type:`single`,answers:{A:`Desde Power Query, usar una expresión DAX para agregar columnas a la tabla Orders que calculen el trimestre natural de la columna OrderDate, el mes natural de la columna OrderDate, el trimestre natural de la columna ShippedDate y el mes natural de la columna ShippedDate.`,B:`Desde Power Query, agregar columnas a la tabla Orders para calcular el trimestre natural y el mes natural de la columna OrderDate.`,C:`Desde Power BI Desktop, usar la opción Auto date/time al crear los informes.`,D:`Desde Power Query, agregar una tabla de fechas (date table). Crear una relación activa con la columna OrderDate de la tabla Orders y una relación inactiva (inactive relationship) con la columna ShippedDate de la tabla Orders.`}},answer:`D`,alert:``,explanation:`Los informes Top Customers y Top Products filtran por mes o trimestre de pedido, mientras que el informe On-Time Shipping filtra por mes o trimestre de envío. Por lo tanto, el modelo debe analizar la tabla Orders por dos fechas diferentes.

Una única tabla de fechas (date table) relacionada con Orders mediante una relación activa en OrderDate y una relación inactiva (inactive relationship) en ShippedDate admite ambos casos: la mayoría de las medidas (measures) usan la relación activa y las medidas de envío activan la inactiva con USERELATIONSHIP. Esto sigue las recomendaciones del esquema en estrella (star schema) y mantiene pequeño el modelo.`,incorrects_explanation:`• A: Power Query usa el lenguaje M, no DAX; además, agregar cuatro columnas de partes de fecha a la tabla de hechos (fact table) aumenta el tamaño del modelo.
• B: Solo cubre OrderDate, por lo que el informe On-Time Shipping no puede filtrar por mes o trimestre de envío.
• C: Auto date/time crea una tabla de fechas (date table) oculta por cada columna de fecha, lo que aumenta el tamaño del modelo, y no se recomienda para modelos de producción.`,referencies:`Microsoft Learn – Date table guidance for Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables)
Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive)
Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/en-us/dax/userelationship-function-dax)`},238:{question:`Debe crear una medida (measure) que devuelva el porcentaje de pedidos con retraso. ¿Cómo debe completar la expresión DAX? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.

Late Orders Percent =
VAR OrderCount =
    COUNTROWS ( 'Orders' )
VAR LateOrders =
    [Box 1] (
        COUNTROWS ( 'Orders' ),
        [Box 2] (Order, [Box 3] )
    )
RETURN
    DIVIDE ( LateOrders, OrderCount )`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-238.png`,answers:{"Box 1":{1:`SUM`,2:`COUNTX`,3:`CALCULATE`,4:`CALCULATETABLE`},"Box 2":{1:`FILTER`,2:`ALLEXCEPT`,3:`CALCULATE`,4:`DATESBETWEEN`},"Box 3":{1:`Orders[OrderDate] > Orders[RequiredDate]`,2:`Orders[ShippedDate] >= Orders[OrderDate]`,3:`Orders[ShippedDate] < Orders[RequiredDate]`,4:`Orders[ShippedDate] > Orders[RequiredDate]`}}},answer:{"Box 1":`3`,"Box 2":`1`,"Box 3":`4`},alert:``,explanation:`La medida (measure) completada es:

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

CALCULATE evalúa COUNTROWS('Orders') en un contexto de filtro (filter context) modificado. FILTER recorre en iteración la tabla Orders y conserva solo las filas que cumplen la condición. Northwind Traders define un pedido con retraso como aquel enviado después de la fecha de envío requerida, por lo que la condición es Orders[ShippedDate] > Orders[RequiredDate]. A continuación, DIVIDE devuelve la proporción de pedidos con retraso respecto a todos los pedidos y controla la división por cero.`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – FILTER function (DAX) (https://learn.microsoft.com/en-us/dax/filter-function-dax)`},239:{question:`Debe crear el informe On-Time Shipping. El informe debe incluir una visualización que muestre el porcentaje de pedidos con retraso.

¿Qué tipo de visualización debe crear?`,options:{type:`single`,answers:{A:`gráfico de barras (bar chart)`,B:`gráfico de dispersión (scatterplot)`,C:`gráfico circular (pie chart)`}},answer:`A`,alert:``,explanation:`El informe On-Time Shipping debe mostrar el porcentaje de pedidos enviados con retraso por país y región de envío. Un gráfico de barras (bar chart) compara una única medida (measure) entre categorías y admite una jerarquía (hierarchy) de país > región con exploración en profundidad (drill-down), por lo que es el objeto visual (visual) adecuado.`,incorrects_explanation:`• B: Un gráfico de dispersión (scatterplot) muestra la relación entre dos medidas (measures) numéricas, no una única medida por categoría.
• C: Un gráfico circular (pie chart) muestra las partes de un todo; los porcentajes de pedidos con retraso por país no suman un total significativo, y un gran número de categorías lo hace ilegible.`,referencies:`Microsoft Learn – Visualization types in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a)`},240:{question:`Debe crear el informe Top Customers. ¿Qué tipo de filtro debe usar y en qué nivel debe aplicar el filtro? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-240.png`,answers:{"Tipo de filtro":{1:`Top N`,2:`Basic`,3:`Advanced`},Nivel:{1:`Página`,2:`Objeto visual (visual)`,3:`Informe`}}},answer:{"Tipo de filtro":`1`,Nivel:`2`},alert:`El original indicaba el nivel 'Página'. En Power BI, el filtro Top N solo está disponible como filtro de objeto visual (visual) (no en el nivel de página ni de informe), por lo que el nivel correcto es 'Objeto visual'.`,explanation:`El informe Top Customers debe mostrar los 20 principales clientes por importe de ventas, por lo que se requiere un filtro Top N (Top 20 según la medida (measure) de ventas).

En Power BI, el tipo de filtro Top N solo está disponible en la sección Filters on this visual del panel de filtros; los filtros de nivel de página y de nivel de informe solo ofrecen el filtrado Basic y Advanced. Por lo tanto, el filtro se aplica en el nivel de objeto visual (visual) y se vuelve a evaluar a medida que los usuarios seleccionan un mes o trimestre, una categoría de producto o una región de ventas.`,incorrects_explanation:``,referencies:`Microsoft Learn – Add a filter to a report in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter)
Microsoft Learn – Types of filters in Power BI reports (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-filter-types)`},241:{question:`Debe minimizar el tamaño del modelo semántico (semantic model). La solución debe cumplir los requisitos de los informes.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Excluir mediante un filtro los productos descatalogados al importar la tabla Products.`,B:`Agrupar la tabla Categories por la columna CategoryID.`,C:`Cambiar la columna OrderID de la tabla Orders al tipo de datos Text.`,D:`Quitar la columna QuantityPerUnit de la tabla Products.`}},answer:`D`,alert:``,explanation:`Quitar las columnas que ningún informe necesita es una de las formas más eficaces de reducir el tamaño de un modelo Import. Ninguno de los informes (Top Products, Top Customers, On-Time Shipping) usa QuantityPerUnit, que es una columna de texto descriptiva, por lo que se puede quitar sin afectar a los requisitos.`,incorrects_explanation:`• A: Los productos descatalogados siguen teniendo ventas históricas; los informes deben mostrar el año actual y los tres últimos años, por lo que quitarlos haría que los informes fueran incorrectos.
• B: CategoryID ya es único en Categories; agrupar por él no reduce el tamaño y podría quitar las columnas descriptivas.
• C: Las columnas de texto usan codificación hash y diccionarios y suelen ser más grandes que las columnas de enteros, por lo que el modelo crecería.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},242:{question:`Debe configurar el acceso para los usuarios del departamento de ventas. La solución debe cumplir los requisitos de seguridad.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Agregar el departamento de ventas como miembro del área de trabajo (workspace) de informes.`,B:`Agregar el grupo de Azure Active Directory del departamento de ventas como Admin del área de trabajo (workspace) de informes.`,C:`Distribuir una aplicación (app) a los usuarios del grupo de Azure Active Directory del departamento de ventas.`,D:`Compartir cada informe con el grupo de Azure Active Directory del departamento de ventas.`}},answer:`B`,alert:`Se mantiene B: las tareas administrativas requieren el rol Admin. Sin embargo, el escenario es contradictorio porque RLS solo se aplica a los usuarios con el rol Viewer, y un Admin no estaría restringido por región.`,explanation:`El departamento de ventas debe poder crear, editar y eliminar contenido; administrar permisos de áreas de trabajo (workspaces), modelos semánticos (semantic models) e informes; publicar, anular la publicación, actualizar y cambiar permisos de una aplicación (app); y asignar a grupos de Microsoft Entra (Azure AD) acceso basado en roles al área de trabajo. Solo el rol Admin del área de trabajo concede todo esto, incluida la administración completa del acceso al área de trabajo.

Los requisitos de seguridad también indican que el acceso debe concederse únicamente a grupos de seguridad (security groups), por lo que se agrega al rol del área de trabajo el grupo del departamento de ventas en lugar de usuarios individuales.

Nota: RLS solo se aplica a los usuarios con el rol Viewer, por lo que en la práctica un Admin elude RLS. La pregunta se centra en las tareas administrativas enumeradas, que requieren el rol Admin.`,incorrects_explanation:`• A: No usa el grupo de seguridad (security group), y el rol Member no puede administrar por completo los permisos del área de trabajo (workspace) (por ejemplo, no puede agregar ni quitar Admins).
• C: Las audiencias de la aplicación (app) obtienen acceso de solo lectura; no pueden crear contenido, administrar permisos ni publicar la aplicación.
• D: Compartir solo concede acceso de lectura (y, opcionalmente, para volver a compartir); no permite crear contenido ni administrar el área de trabajo y la aplicación.`,referencies:`Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)
Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Give users access to workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-give-access-new-workspaces)`},243:{question:`Debe diseñar el modelo de datos y las relaciones para la hoja de cálculo Customer Details y la tabla Orders mediante Power BI. La solución debe cumplir los requisitos de los informes.

Para cada una de las siguientes afirmaciones, seleccione Sí si la afirmación es verdadera. De lo contrario, seleccione No.

NOTA: Cada selección correcta vale un punto.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-243.png`,answers:{1:`Se debe crear una relación entre la columna CustomerID de la hoja de cálculo Customer Details y la columna CustomerID de la tabla Orders.`,2:`El tipo de datos de las columnas de la relación entre la hoja de cálculo Customer Details y la tabla Orders debe establecerse en Text.`,3:`El campo Region usado para filtrar el informe Top Customers debe proceder de la tabla Orders.`}},answer:{1:!1,2:!0,3:!1},alert:`El original indicaba Sí/No/No. Según las tablas del caso, Orders[CustomerID] contiene códigos de texto (VINET) que coinciden con CustomerCRMID en la hoja de cálculo Customer Details, no con su CustomerID entero; por lo tanto, la relación no es CustomerID–CustomerID (No) y las columnas deben ser de tipo Text (Sí).`,explanation:`Afirmación 1 – No. En la hoja de cálculo Customer Details, CustomerID es un entero secuencial (1, 2, 3…), mientras que CustomerID en la tabla Orders es un código NCHAR como VINET. Esos códigos coinciden con la columna CustomerCRMID de la hoja de cálculo (ALFKI, ANATR…), por lo que la relación debe crearse entre Customer Details[CustomerCRMID] y Orders[CustomerID].

Afirmación 2 – Sí. Ambas columnas de clave usadas en esa relación contienen códigos alfanuméricos, por lo que deben ser del tipo de datos Text; las columnas de ambos lados de una relación deben tener el mismo tipo de datos.

Afirmación 3 – No. La tabla Orders no tiene ninguna columna Region (solo ShipRegion, que es la dirección de envío). La región de ventas es un atributo almacenado en tablas de dimensiones (dimension tables) (Customer Details / Sales Employees), no en la tabla de hechos (fact table) Orders.`,incorrects_explanation:``,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Data types in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-types)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},244:{question:`Debe crear una solución para cumplir los requisitos de notificación del departamento de envíos del almacén. ¿Qué debe hacer? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.

Rellenar un [Dropdown 1] mediante una visualización de tarjeta (card) que muestre el porcentaje de pedidos con retraso en el …, y después configurar un [Dropdown 2]`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-244.png`,answers:{"Dropdown 1":{1:`informe`,2:`marcador (bookmark)`,3:`panel (dashboard)`},"Dropdown 2":{1:`alerta de datos (data alert).`,2:`vista de teléfono.`,3:`suscripción (subscription).`}}},answer:{"Dropdown 1":`3`,"Dropdown 2":`1`},alert:``,explanation:`Se debe notificar al departamento de envíos del almacén cuando el porcentaje de pedidos con retraso del mes actual supere el 5%. Las alertas de datos (data alerts) del servicio Power BI envían notificaciones cuando un valor cruza un umbral, pero solo se pueden establecer en iconos (tiles) de panel (dashboard) de tipo tarjeta (card), KPI o medidor (gauge).

Por lo tanto, ancle a un panel una tarjeta que muestre el porcentaje de pedidos con retraso y, a continuación, configure una alerta de datos en ese icono con un umbral del 5%. Una suscripción (subscription) envía instantáneas según una programación, independientemente del valor, y la vista de teléfono solo cambia el diseño móvil (mobile layout).`,incorrects_explanation:``,referencies:`Microsoft Learn – Set data alerts in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts)
Microsoft Learn – Email subscriptions for reports and dashboards in the Power BI service (https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-subscribe)`},245:{question:`Debe crear el modelo semántico (semantic model).

¿Qué modo de almacenamiento (storage mode) debe usar para las tablas del modelo semántico?`,options:{type:`single`,answers:{A:`conexión dinámica (live connection)`,B:`Dual`,C:`Import`,D:`DirectQuery`}},answer:`C`,alert:``,explanation:`Los orígenes son pequeños (una base de datos de Azure SQL de 2 GB y un archivo de Excel de 5 MB en SharePoint Online), los datos solo tienen que estar al día a las 7 AM de cada día y los informes deben proporcionar tiempos de respuesta rápidos. Además, un único modelo semántico (semantic model) debe combinar ambos orígenes.

El modo Import cumple todos estos requisitos: una actualización programada (scheduled refresh) diaria mantiene los datos al día, VertiPaq ofrece el rendimiento de consulta más rápido y los datos de ambos orígenes se pueden combinar en un solo modelo.`,incorrects_explanation:`• A: Una conexión dinámica (live connection) se conecta a un modelo publicado existente; no se puede usar para crear un modelo nuevo a partir de estos orígenes.
• B: Dual se usa en modelos compuestos (composite models) junto con tablas DirectQuery; aquí no hay ningún requisito de DirectQuery.
• D: DirectQuery consulta el origen en cada interacción, lo que da tiempos de respuesta más lentos, y no es necesario porque la actualización (refresh) diaria es suficiente.`,referencies:`Microsoft Learn – Manage storage mode in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode)
Microsoft Learn – Semantic model modes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand)`},246:{question:`Debe crear una relación en el modelo de datos para RLS. ¿Qué debe hacer? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.

Crear una relación de [Dropdown 1] entre la tabla Sales Employees y la [Dropdown 2].`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Dropdown 1":{1:`uno a uno (one-to-one)`,2:`uno a varios (one-to-many)`,3:`varios a uno (many-to-one)`,4:`varios a varios (many-to-many)`},"Dropdown 2":{1:`tabla Orders`,2:`tabla Suppliers`,3:`tabla Order Details`,4:`hoja de cálculo Customer Details`}},answer_image:`image/PL-300/PL-300-options-246.png`},answer:{"Dropdown 1":`4`,"Dropdown 2":`1`},alert:`La imagen de la respuesta solo muestra 'varios a varios (many-to-many)'; la segunda casilla (tabla Orders) se ha deducido del escenario y tiene una confianza media (algunas fuentes proponen la hoja de cálculo Customer Details).`,explanation:`Los usuarios de ventas deben ver solo los datos de la región de ventas a la que están asignados en la tabla Sales Employees, y el filtro RLS [EmailAddress] = USERNAME() se aplica a Sales Employees. La tabla Orders no tiene ninguna columna EmployeeID, por lo que el filtro no se puede propagar por empleado; debe propagarse por región.

Cada empleado está asignado a una región, pero varios empleados comparten una región y a cada región pertenecen muchos pedidos. Por lo tanto, la región no es única en ninguno de los lados, así que la relación entre Sales Employees y Orders (por región / región de envío) debe ser de varios a varios (many-to-many), con Sales Employees filtrando Orders. El filtro RLS restringe entonces los pedidos a la región del usuario.`,incorrects_explanation:``,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Many-to-many relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-many-to-many)
Microsoft Learn – Row-level security (RLS) guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance)`},247:{question:`Debe crear una relación en el conjunto de datos (dataset) para RLS. ¿Qué debe hacer? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.

Crear una relación de [Dropdown 1] entre la tabla Sales Employees y la [Dropdown 2].`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-247.png`,answers:{"Dropdown 1":{1:`uno a uno (one-to-one)`,2:`uno a varios (one-to-many)`,3:`varios a uno (many-to-one)`,4:`varios a varios (many-to-many)`},"Dropdown 2":{1:`tabla Orders`,2:`tabla Suppliers`,3:`tabla Order Details`,4:`hoja de cálculo Customer Details`}}},answer:{"Dropdown 1":`4`,"Dropdown 2":`1`},alert:`El original indicaba una relación de uno a varios (one-to-many) entre Sales Employees y Orders, pero la tabla Orders no tiene EmployeeID y varios empleados comparten una región; la relación por región debe ser de varios a varios (many-to-many) (coherente con la imagen de la respuesta de la pregunta anterior).`,explanation:`Este es el mismo requisito que el de la pregunta anterior. La regla RLS [EmailAddress] = USERNAME() filtra la tabla Sales Employees, y los usuarios deben ver solo los datos de su región de ventas.

La tabla Orders no contiene una columna EmployeeID, por lo que no es posible una relación de uno a varios (one-to-many) de empleados a pedidos. El filtro debe fluir a través de la región: varios empleados pueden compartir una región y existen muchos pedidos por región, por lo que la relación entre Sales Employees y Orders es de varios a varios (many-to-many), con la dirección del filtro de Sales Employees a Orders.`,incorrects_explanation:``,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Many-to-many relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-many-to-many)
Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},248:{question:`Debe minimizar el tamaño del conjunto de datos (dataset). La solución debe cumplir los requisitos de los informes.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Cambiar la columna OrderID de la tabla Orders al tipo de datos de texto.`,B:`Excluir mediante un filtro los productos descatalogados al importar la tabla Product.`,C:`Quitar la columna QuantityPerUnit de la tabla Products.`,D:`Agrupar la tabla Categories por la columna CategoryID.`}},answer:`C`,alert:``,explanation:`Quitar las columnas que ningún informe necesita reduce directamente el tamaño de un modelo Import. QuantityPerUnit es una columna de texto descriptiva que ninguno de los informes requeridos usa, por lo que quitarla cumple el requisito sin afectar a los informes.`,incorrects_explanation:`• A: Convertir una clave de enteros en texto aumenta el tamaño de almacenamiento.
• B: Los productos descatalogados tienen ventas históricas que los informes deben mostrar para el año actual y los tres últimos años.
• D: CategoryID ya es único; agrupar por él no reduce el tamaño del modelo.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},249:{question:`Debe crear el conjunto de datos (dataset).

¿Qué modo de conjunto de datos debe usar?`,options:{type:`single`,answers:{A:`DirectQuery`,B:`Import`,C:`Conexión dinámica (live connection)`,D:`Compuesto`}},answer:`B`,alert:`El original indicaba 'Compuesto' basándose en un almacenamiento de datos (data warehouse) en tiempo real que no existe en el caso. Los orígenes son pequeños, solo se necesita una actualización (refresh) diaria y se requiere un rendimiento rápido, por lo que el modo correcto es Import (coherente con la pregunta 245).`,explanation:`El volumen de datos es pequeño (una base de datos de Azure SQL de 2 GB y un archivo de Excel de 5 MB), los datos solo tienen que estar al día a las 7 AM de cada día y los informes deben proporcionar tiempos de respuesta rápidos. Un único conjunto de datos (dataset) debe combinar ambos orígenes.

El modo Import lo satisface todo: una actualización programada (scheduled refresh) diaria cumple el requisito de vigencia de los datos, el motor en memoria ofrece el mejor rendimiento interactivo y ambos orígenes se pueden combinar en un solo modelo. No hay ningún requisito de tiempo real ni de volumen muy grande que justifique DirectQuery o un modelo compuesto (composite model).`,incorrects_explanation:`• A: DirectQuery envía consultas al origen en cada interacción, lo que ralentiza los tiempos de respuesta, y es innecesario porque la actualización (refresh) diaria es suficiente.
• C: Una conexión dinámica (live connection) reutiliza un modelo publicado existente y no se puede usar para crear un conjunto de datos (dataset) nuevo a partir de estos orígenes.
• D: Un modelo compuesto (composite model) mezcla tablas DirectQuery e Import; aquí ninguna tabla necesita DirectQuery, por lo que solo agrega complejidad y consultas más lentas.`,referencies:`Microsoft Learn – Semantic model modes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand)
Microsoft Learn – Manage storage mode in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode)
Microsoft Learn – Use composite models in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-composite-models)`},250:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Está modelando datos mediante Microsoft Power BI. Parte del modelo de datos es una tabla grande de Microsoft SQL Server denominada Order que tiene más de 100 millones de registros. Durante el proceso de desarrollo, debe importar una muestra de los datos de la tabla Order.

Solución: Escribe una expresión DAX que usa la función FILTER.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Las expresiones DAX se evalúan sobre datos que ya se han cargado en el modelo, por lo que un FILTER de DAX no reduce lo que se importa de SQL Server; se seguirían cargando los 100 millones de filas.

Para importar solo una muestra, filtre las filas en Power Query (por ejemplo, conserve las N primeras filas o un intervalo de fechas) o use una instrucción SQL en el origen. Con el plegado de consultas (query folding), el filtro se envía a SQL Server como una cláusula WHERE / TOP.`,incorrects_explanation:`• A: Un FILTER de DAX solo funciona con datos que ya están en el modelo y no limita los datos importados.`,referencies:`Microsoft Learn – Power Query query folding (https://learn.microsoft.com/en-us/power-query/query-folding-basics)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},251:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Está modelando datos mediante Microsoft Power BI. Parte del modelo de datos es una tabla grande de Microsoft SQL Server denominada Order que tiene más de 100 millones de registros. Durante el proceso de desarrollo, debe importar una muestra de los datos de la tabla Order.

Solución: Agrega un filtro de nivel de informe que filtra en función de la fecha de pedido.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Un filtro de nivel de informe solo limita lo que muestran los objetos visuales (visuals); se aplica después de que los datos se hayan cargado en el modelo, por lo que se sigue importando toda la tabla Order.

Para importar una muestra, filtre las filas en Power Query (idealmente con plegado en SQL Server) antes de la carga.`,incorrects_explanation:`• A: Los filtros de nivel de informe no reducen la cantidad de datos importados en el modelo.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Add a filter to a report in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter)`},252:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Crea un parámetro denominado DataSourceExcel que contiene el nombre de archivo y la ubicación de un origen de datos (data source) de Microsoft Excel. Debe actualizar la consulta para que haga referencia al parámetro en lugar de a varias copias codificadas de forma rígida de la ubicación en cada definición de consulta.

Solución: Agrega un objeto visual (visual) personalizado de Power Apps al informe.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`El objeto visual (visual) de Power Apps inserta una aplicación (app) de lienzo (canvas) en un informe para ofrecer interactividad o escritura diferida. No tiene ningún efecto en las definiciones de consulta de Power Query ni en las rutas de los orígenes de datos (data sources).

Para cumplir el objetivo, edite cada consulta (por ejemplo, el paso Source o el Advanced Editor) y reemplace la ruta codificada de forma rígida por el parámetro DataSourceExcel, como Excel.Workbook(File.Contents(DataSourceExcel), null, true).`,incorrects_explanation:`• A: Un objeto visual (visual) de informe no puede cambiar el origen de datos (data source) que usan las consultas de Power Query.`,referencies:`Microsoft Learn – Using parameters in Power Query (https://learn.microsoft.com/en-us/power-query/power-query-query-parameters)
Microsoft Learn – Power Apps visual for Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-powerapp)`},253:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Crea un parámetro denominado DataSourceExcel que contiene el nombre de archivo y la ubicación de un origen de datos (data source) de Microsoft Excel. Debe actualizar la consulta para que haga referencia al parámetro en lugar de a varias copias codificadas de forma rígida de la ubicación en cada definición de consulta.

Solución: Crea una consulta nueva que hace referencia a DataSourceExcel.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Crear una consulta nueva no cambia las consultas existentes, que siguen conteniendo la ubicación del archivo codificada de forma rígida. El objetivo requiere actualizar las definiciones de las consultas existentes.

El enfoque correcto es modificar cada consulta existente (en la configuración del paso Source o en el Advanced Editor) para que el argumento de la ruta del archivo se reemplace por el parámetro, por ejemplo Source = Excel.Workbook(File.Contents(DataSourceExcel), null, true).`,incorrects_explanation:`• A: Una consulta nueva deja sin cambios las rutas codificadas de forma rígida en las consultas originales.`,referencies:`Microsoft Learn – Using parameters in Power Query (https://learn.microsoft.com/en-us/power-query/power-query-query-parameters)`},254:{question:`Tiene el objeto visual (visual) que se muestra en la ilustración Original.

image/PL-300/PL-300-options-254-1.png

Debe configurar el objeto visual como se muestra en la ilustración Modified.

image/PL-300/PL-300-options-254-2.png

¿Qué debe agregar al objeto visual?`,options:{type:`single`,answers:{A:`una medida (measure)`,B:`una línea de tendencia (trendline)`,C:`una previsión (forecast)`,D:`una línea Average`}},answer:`C`,alert:``,explanation:`La ilustración Modified prolonga la línea más allá de la última fecha (hasta enero de 2019) con un valor proyectado y una banda de confianza sombreada. Este es el resultado de la opción Forecast del panel Analytics de un gráfico de líneas (line chart), que usa el suavizado exponencial sobre la serie temporal histórica y permite establecer la duración de la previsión (forecast), el intervalo de confianza y la estacionalidad.`,incorrects_explanation:`• A: Una medida (measure) agrega otra serie calculada; no crea una proyección con un intervalo de confianza.
• B: Una línea de tendencia (trend line) se ajusta a los puntos de datos existentes y no prolonga el eje con una banda de confianza.
• D: Una línea Average es una línea de referencia (reference line) horizontal constante en el valor medio.`,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane)`},255:{question:`Tiene previsto crear el gráfico que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-255.png

¿Cómo debe crear la línea horizontal discontinua que indica el percentil 40 de las ventas diarias del período mostrado?`,options:{type:`single`,answers:{A:`Crear una línea horizontal que tenga un valor fijo de 24,000.`,B:`Agregar al objeto visual (visual) una medida (measure) que use la siguiente expresión DAX: Measure = PERCENTILEX.EXC(Sales, Sales[Total Sales], 0.40)`,C:`Agregar una nueva línea de percentil que use Total Sales como medida (measure) y 40% como percentil.`,D:`Agregar al objeto visual (visual) una medida (measure) que use la siguiente expresión DAX: Measure = PERCENTILEX.INC(Sales, Sales[Total Sales], 0.40)`}},answer:`C`,alert:``,explanation:`El panel Analytics de un gráfico de líneas (line chart) incluye una línea Percentile. Se seleccionan la medida (measure) (Total Sales) y el percentil (40%), y Power BI dibuja una línea de referencia (reference line) horizontal discontinua que se recalcula para los puntos de datos mostrados, por lo que se adapta cuando cambian los filtros.`,incorrects_explanation:`• A: Una línea constante en 24,000 es estática y no representa el percentil 40 cuando cambian los datos o los filtros.
• B: Agregar una medida (measure) al objeto visual (visual) crea otra serie evaluada por punto de datos, no una única línea de referencia (reference line) de percentil para todo el período.
• D: El mismo problema que B: la medida se evaluaría en el contexto de cada fecha en lugar de dibujar una única línea de referencia para todo el período.`,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane)`},256:{question:`Tiene una tabla que contiene datos de ventas y aproximadamente 1,000 filas. Debe identificar los valores atípicos (outliers) de la tabla.

¿Qué tipo de visualización debe usar?`,options:{type:`single`,answers:{A:`gráfico de áreas (area chart)`,B:`gráfico de anillos (donut chart)`,C:`gráfico de dispersión (scatter plot)`,D:`gráfico circular (pie chart)`}},answer:`C`,alert:``,explanation:`Un gráfico de dispersión (scatter chart) representa cada punto de datos en la intersección de dos valores numéricos, por lo que los puntos alejados del clúster principal destacan de inmediato. Microsoft Learn menciona la búsqueda de valores atípicos (outliers) como un uso típico de los gráficos de dispersión, y se pueden mostrar 1,000 filas sin problemas de muestreo.`,incorrects_explanation:`• A: Un gráfico de áreas (area chart) muestra la magnitud del cambio a lo largo de un eje, como el tiempo, y agrega los valores, lo que oculta los puntos individuales.
• B: Un gráfico de anillos (donut chart) muestra la proporción de las partes respecto a un todo.
• D: Un gráfico circular (pie chart) muestra la proporción de las partes respecto a un todo y no puede revelar valores atípicos (outliers) individuales.`,referencies:`Microsoft Learn – Scatter, bubble, and dot plot charts in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-scatter)`},257:{question:`Tiene una colección de informes para el departamento de RR. HH. de su empresa. Debe crear una visualización para el departamento de RR. HH. que muestre los recuentos históricos de empleados y prediga las tendencias durante los próximos seis meses.

¿Qué tipo de visualización debe usar?`,options:{type:`single`,answers:{A:`gráfico de dispersión (scatter chart)`,B:`gráfico de cinta (ribbon chart)`,C:`gráfico de líneas (line chart)`,D:`elementos influyentes clave (key influencers)`}},answer:`C`,alert:``,explanation:`Un gráfico de líneas (line chart) muestra una medida (measure) a lo largo de un eje de tiempo continuo y, mediante el panel Analytics, admite una Forecast con una duración de previsión (forecast) configurable (por ejemplo, seis meses). Por lo tanto, muestra tanto los recuentos históricos de empleados como la tendencia prevista.`,incorrects_explanation:`• A: Un gráfico de dispersión (scatter chart) muestra la relación entre dos valores numéricos y no tiene ninguna previsión (forecast) integrada.
• B: Un gráfico de cinta (ribbon chart) muestra los cambios de clasificación entre categorías a lo largo del tiempo y no tiene previsión.
• D: Elementos influyentes clave (key influencers) identifica los factores que impulsan una métrica; no realiza previsiones de una serie temporal.`,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane)
Microsoft Learn – Line charts in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-line-chart)`},258:{question:`Tiene el objeto visual (visual) que se muestra en la ilustración.

image/PL-300/PL-300-options-258.png

Debe mostrar la relación entre Total Cost y Total Sales a lo largo del tiempo.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Agregar un eje de reproducción.`,B:`Agregar una segmentación de datos (slicer) para el año.`,C:`Desde el panel Analytics, agregar una línea Average.`,D:`Crear una medida (measure) DAX que calcule el crecimiento interanual.`}},answer:`A`,alert:``,explanation:`La ilustración es un gráfico de dispersión (burbujas) de Total Cost frente a Total Sales. Agregar un campo de fecha (por ejemplo, Year) al área Play axis anima el gráfico a lo largo del tiempo y muestra cómo evoluciona la relación entre costo y ventas para cada punto.`,incorrects_explanation:`• B: Una segmentación de datos (slicer) muestra un período seleccionado cada vez; no muestra el cambio a lo largo del tiempo en un único objeto visual (visual).
• C: Una línea Average es una referencia estática y no tiene dimensión temporal.
• D: Una medida (measure) interanual es un cálculo nuevo y no muestra en el objeto visual la relación entre costo y ventas a lo largo del tiempo.`,referencies:`Microsoft Learn – Scatter, bubble, and dot plot charts in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-scatter)`},259:{question:`Está creando una visualización de gráfico de columnas (column chart). Configura los grupos como se muestra en la ilustración Groups.

image/PL-300/PL-300-options-259-1.png

La visualización aparece como se muestra en la ilustración Chart.

image/PL-300/PL-300-options-259-2.png

Para cada una de las siguientes afirmaciones, seleccione Sí si la afirmación es verdadera. De lo contrario, seleccione No.

NOTA: Cada selección correcta vale un punto.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-259-3.png`,answers:{1:`Los datos están segmentados en 10 grupos.`,2:`Los datos se dividieron en deciles.`,3:`Para aumentar el tamaño del rango, debe disminuir el número de rangos.`}},answer:{1:!0,2:!1,3:!0},alert:``,explanation:`Afirmación 1 – Sí. El grupo usa Bin type = Number of bins con un número de rangos de 10, y el gráfico muestra 10 columnas.

Afirmación 2 – No. La discretización crea intervalos de igual amplitud ((4.4 − 2) / 10 = 0.24). Los deciles contendrían el mismo número de filas en cada grupo, pero las alturas de las columnas del gráfico difieren mucho.

Afirmación 3 – Sí. Para un intervalo fijo (mínimo 2, máximo 4.4), tamaño del rango = intervalo / número de rangos, por lo que un tamaño de rango mayor requiere un número de rangos menor.`,incorrects_explanation:``,referencies:`Microsoft Learn – Use grouping and binning in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-grouping-and-binning)`},260:{question:`Crea un informe para ayudar al equipo de ventas a comprender su rendimiento y los factores que impulsan las ventas. El equipo necesita una única visualización para identificar qué factores afectan al éxito.

¿Qué tipo de visualización debe usar?`,options:{type:`single`,answers:{A:`Elementos influyentes clave (key influencers)`,B:`Gráfico de embudo (funnel chart)`,C:`Q&A`,D:`Gráfico de columnas agrupadas y líneas (line and clustered column chart)`}},answer:`A`,alert:``,explanation:`El objeto visual (visual) de elementos influyentes clave (key influencers) es un objeto visual de IA que analiza una métrica o un resultado objetivo y clasifica los factores que lo impulsan (por ejemplo, qué hace que sea más probable ganar un acuerdo). Identifica los factores que impulsan el éxito en un único objeto visual.`,incorrects_explanation:`• B: Un gráfico de embudo (funnel chart) muestra valores a través de fases (stages) secuenciales, no los factores que influyen en ellos.
• C: Q&A responde a preguntas en lenguaje natural; no analiza los factores impulsores.
• D: Un gráfico combinado compara medidas (measures) entre categorías sin ningún análisis de factores impulsores.`,referencies:`Microsoft Learn – Create key influencers visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-influencers)`},261:{question:`Tiene cinco regiones de ventas. Cada región tiene asignado un único vendedor. Tiene un conjunto de datos (dataset) importado que tiene un rol dinámico de seguridad de nivel de fila (row-level security, RLS) denominado Sales. El rol Sales filtra los datos de transacciones de ventas por vendedor. Los vendedores deben ver solo los datos de su región.

Publica el conjunto de datos en powerbi.com, establece la pertenencia al rol RLS y distribuye el conjunto de datos y los informes relacionados a los vendedores. Una vendedora informa de que cree que debería ver más datos.

Debe comprobar qué datos ve actualmente la vendedora. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Usar la opción Test as role para ver los datos como la cuenta de usuario de la vendedora.`,B:`Usar la opción Test as role para ver los datos como el rol Sales.`,C:`Indicar a la vendedora que abra el informe en Microsoft Power BI Desktop.`,D:`Filtrar los datos de los informes para que coincidan con la lógica prevista del filtro de la tabla de transacciones de ventas.`}},answer:`A`,alert:``,explanation:`Con RLS dinámica, las filas devueltas dependen de la identidad del usuario (USERPRINCIPALNAME()). En el servicio Power BI, Security > Test as role permite elegir el rol y también ver los informes como una persona concreta, de modo que se ven exactamente los datos que devuelve la cuenta de la vendedora.`,incorrects_explanation:`• B: Probar solo como el rol Sales usa su propia identidad, por lo que el filtro dinámico se evalúa para usted, no para la vendedora.
• C: Abrir el informe en Power BI Desktop no reproduce la pertenencia al rol del lado del servicio ni la evaluación de RLS para ese usuario.
• D: Filtrar manualmente el informe solo comprueba la lógica prevista; no muestra lo que el rol RLS devuelve realmente para el usuario.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)`},262:{question:`Tiene una colección de informes para el departamento de RR. HH. de su empresa. Los conjuntos de datos (datasets) usan seguridad de nivel de fila (row-level security, RLS). La empresa tiene varias regiones de ventas y cada una de ellas tiene un responsable de RR. HH.

Debe asegurarse de que los responsables de RR. HH. puedan interactuar únicamente con los datos de su región. Se debe impedir que los responsables de RR. HH. cambien el diseño de los informes.

¿Cómo debe aprovisionar el acceso a los informes para los responsables de RR. HH.?`,options:{type:`single`,answers:{A:`Crear una nueva área de trabajo (workspace), copiar los conjuntos de datos (datasets) y los informes, y agregar a los responsables de RR. HH. como miembros del área de trabajo.`,B:`Publicar los informes en un área de trabajo (workspace) distinta de la que hospeda los conjuntos de datos (datasets).`,C:`Publicar los informes en una aplicación (app) y conceder permiso de acceso a los responsables de RR. HH.`,D:`Agregar a los responsables de RR. HH. como miembros del área de trabajo (workspace) existente que hospeda los informes y los conjuntos de datos (datasets).`}},answer:`C`,alert:``,explanation:`Una aplicación de Power BI (Power BI app) es la forma estándar de distribuir contenido a los consumidores. Las audiencias de la aplicación obtienen una experiencia de solo lectura: pueden filtrar, segmentar y explorar en profundidad, pero no pueden editar el diseño del informe ni el modelo semántico (semantic model).

RLS se aplica a los consumidores de la aplicación (y a los Viewers del área de trabajo (workspace)), por lo que cada responsable de RR. HH. solo ve las filas permitidas para su región. Los Admins, Members y Contributors del área de trabajo no están sujetos a RLS y pueden editar el contenido.`,incorrects_explanation:`• A: El rol Member concede permisos de edición y omite RLS; copiar los conjuntos de datos (datasets) también duplica el contenido y el mantenimiento.
• B: Separar los informes y los conjuntos de datos en distintas áreas de trabajo (workspaces) es un patrón de implementación; por sí solo no proporciona a los responsables de RR. HH. un acceso de solo lectura filtrado por RLS.
• D: Los Members pueden editar los informes y no están sujetos a RLS, por lo que no se cumple ninguno de los dos requisitos.`,referencies:`Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps)
Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},263:{question:`Su empresa planea separar por completo los recursos de desarrollo y de producción, como conjuntos de datos (datasets), informes y paneles (dashboards), en Microsoft Power BI.

Debe recomendar una estrategia de ciclo de vida de la aplicación. La solución debe minimizar el mantenimiento necesario para actualizar el acceso e impedir que los usuarios finales vean los recursos de desarrollo.

¿Qué debe recomendar?`,options:{type:`single`,answers:{A:`Crear los informes de producción en un área de trabajo (workspace) independiente que use un conjunto de datos (dataset) compartido del área de trabajo de desarrollo. Conceder a los usuarios finales acceso al área de trabajo de producción.`,B:`En la misma área de trabajo (workspace), crear copias independientes de los recursos y anexar (append) DEV a los nombres de los recursos copiados. Conceder a los usuarios finales acceso al área de trabajo.`,C:`Crear áreas de trabajo (workspaces) independientes para desarrollo y producción. Conceder a los usuarios finales acceso al área de trabajo de producción.`,D:`Crear un área de trabajo (workspace) para desarrollo. Desde el área de trabajo, publicar una aplicación (app) para producción.`}},answer:`C`,alert:``,explanation:`Las áreas de trabajo (workspaces) independientes por entorno proporcionan un límite de seguridad claro: los creadores de contenido trabajan en el área de trabajo de desarrollo y a los usuarios finales se les concede acceso solo al área de trabajo de producción, por lo que nunca ven los recursos de desarrollo.

El acceso se administra una sola vez en el nivel del área de trabajo, lo que mantiene bajo el mantenimiento. Esta es también la base de las características de ALM de Power BI, como las canalizaciones de implementación (deployment pipelines), en las que cada fase (stage) es un área de trabajo distinta.`,incorrects_explanation:`• A: Los informes de producción dependerían de un conjunto de datos (dataset) del área de trabajo (workspace) de desarrollo, por lo que desarrollo y producción no están completamente separados.
• B: Mantener copias DEV en la misma área de trabajo expone el contenido de desarrollo a todos los usuarios con acceso al área de trabajo.
• D: Todos los recursos permanecen en una sola área de trabajo; la aplicación (app) solo distribuye contenido, no separa los recursos de desarrollo y producción.`,referencies:`Microsoft Learn – Overview of Fabric deployment pipelines (https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines)
Microsoft Learn – Power BI implementation planning: Content lifecycle management (https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-content-lifecycle-management-overview)`},264:{question:`Tiene una página del informe que contiene los objetos visuales (visuals) que se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-264-1.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-264-2.png`,answers:{"Seleccionar un trimestre en el gráfico de líneas (line chart) va a [opción] el gráfico de columnas agrupadas (clustered column chart).":{1:`filtrar de forma cruzada (cross-filter)`,2:`resaltar de forma cruzada (cross-highlight)`,3:`no afectar`},"Seleccionar un punto de datos de la línea Tailspin Toys en el gráfico de líneas (line chart) va a [opción] el mapa.":{1:`filtrar de forma cruzada (cross-filter)`,2:`resaltar de forma cruzada (cross-highlight)`,3:`no afectar`}}},answer:{"Seleccionar un trimestre en el gráfico de líneas (line chart) va a [opción] el gráfico de columnas agrupadas (clustered column chart).":`3`,"Seleccionar un punto de datos de la línea Tailspin Toys en el gráfico de líneas (line chart) va a [opción] el mapa.":`1`},alert:`La explicación original indicaba "filtrar de forma cruzada (cross-filter)" para el gráfico de columnas (column chart) y "resaltar de forma cruzada (cross-highlight)" para el mapa, aplicando el comportamiento predeterminado. En la ilustración (modo Edit interactions), el gráfico de columnas tiene activo el icono None y el mapa tiene activo el icono Filter, por lo que la respuesta correcta es "no afectar" y "filtrar de forma cruzada".`,explanation:`La ilustración muestra el informe en el modo Edit interactions con el gráfico de líneas (line chart) (Quarterly Sales USD by Buying Group) seleccionado. Cada uno de los demás objetos visuales (visuals) muestra los iconos de interacción, y la opción activa aparece resaltada.

En el gráfico de columnas agrupadas (clustered column chart) (Sales USD for Q1 2016 and Prior Year), el icono None (círculo con una barra diagonal) es el activo, por lo que las selecciones del gráfico de líneas no le afectan.

En el mapa, solo están disponibles los iconos Filter y None, y Filter es el activo, por lo que seleccionar un punto de datos de la línea Tailspin Toys filtra de forma cruzada el mapa (muestra solo los datos de esa selección).`,incorrects_explanation:``,referencies:`Microsoft Learn – Change how visuals interact in a Power BI report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-visual-interactions)`},265:{question:`Está desarrollando una página del informe. Algunos usuarios navegarán por el informe mediante el teclado y otros consumirán el informe mediante un lector de pantalla.

Debe asegurarse de que los usuarios puedan consumir el contenido de una página del informe en un orden lógico.

¿Qué debe configurar en Microsoft Power BI Desktop?`,options:{type:`single`,answers:{A:`el orden de los marcadores (bookmarks)`,B:`el orden de las capas`,C:`el orden de tabulación (tab order)`,D:`la posición X`}},answer:`C`,alert:``,explanation:`El orden de tabulación (tab order), que se configura en el panel Selection, define la secuencia en la que los usuarios de teclado se desplazan por los objetos visuales (visuals) de una página. Los lectores de pantalla siguen el mismo orden, por lo que configurarlo garantiza que el contenido se consuma en una secuencia lógica independientemente del diseño visual.`,incorrects_explanation:`• A: Los marcadores (bookmarks) capturan estados del informe (filtros, visibilidad); su orden no define la navegación con teclado ni con lector de pantalla.
• B: El orden de capas (orden Z) controla qué objeto visual (visual) superpuesto queda delante; es solo visual.
• D: La posición X solo establece la ubicación horizontal de un objeto visual y no controla la secuencia de navegación.`,referencies:`Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports)
Microsoft Learn – Consume Power BI reports by using accessibility features (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-consuming-tools)`},266:{question:`Crea un panel (dashboard) mediante el servicio Microsoft Power BI. El panel contiene un objeto visual (visual) de tarjeta (card) que muestra las ventas totales del año actual.

Concede a los usuarios acceso al panel mediante el rol Viewer en el área de trabajo (workspace).

Un usuario quiere recibir notificaciones diarias del número que se muestra en el objeto visual de tarjeta. Debe automatizar las notificaciones.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Compartir el panel (dashboard) con el usuario.`,B:`Crear una suscripción (subscription).`,C:`Crear una alerta de datos (data alert).`,D:`Etiquetar al usuario en un comentario.`}},answer:`B`,alert:`El original indicaba C (alerta de datos (data alert)). Las alertas solo se desencadenan cuando el valor supera un umbral; para recibir cada día, de forma programada, el número de la tarjeta (card), la característica adecuada es la suscripción (subscription) (B). Algunos bancos de preguntas indican C, por lo que la confianza es media.`,explanation:`Una suscripción (subscription) envía un correo electrónico programado (por ejemplo, diario) con una instantánea del panel (dashboard) y un vínculo a él, por lo que el usuario recibe automáticamente cada día el valor actual que se muestra en la tarjeta (card). Los usuarios con el rol Viewer pueden suscribirse ellos mismos al contenido al que tienen acceso.

Las alertas de datos (data alerts) están diseñadas para notificaciones basadas en umbrales: se activan solo cuando el valor del icono (tile) cruza un límite definido después de una actualización (refresh) de datos, no para informar del valor según una programación fija.`,incorrects_explanation:`• A: Compartir concede acceso; el usuario ya tiene acceso mediante el rol Viewer, y compartir no envía notificaciones periódicas.
• C: Una alerta de datos (data alert) notifica solo cuando el valor cruza un umbral después de una actualización (refresh); no es una entrega diaria programada del número.
• D: Etiquetar a un usuario en un comentario es una notificación manual puntual y no se puede programar.`,referencies:`Microsoft Learn – Email subscriptions for reports and dashboards in the Power BI service (https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-subscribe)
Microsoft Learn – Set data alerts in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts)`},267:{question:`Tiene un panel (dashboard) de Microsoft Power BI.

Debe asegurarse de que los consumidores del panel puedan enviarle comentarios que sean visibles para los demás consumidores del panel.

¿Qué debe usar?`,options:{type:`single`,answers:{A:`Feedback`,B:`Subscribe`,C:`Comments`,D:`Mark as favorite`}},answer:`C`,alert:``,explanation:`Los comentarios se pueden agregar a un panel (dashboard) completo o a iconos (tiles) individuales, y son visibles para todos los que tienen acceso al panel. Los usuarios también pueden @mencionar a compañeros, lo que hace que los comentarios sean la herramienta adecuada para compartir opiniones.`,incorrects_explanation:`• A: Feedback envía comentarios sobre el producto a Microsoft, no al propietario del contenido ni a otros consumidores.
• B: Subscribe entrega instantáneas programadas por correo electrónico; no recopila comentarios.
• D: Los favoritos son un acceso rápido personal y no son visibles para los demás.`,referencies:`Microsoft Learn – Add comments to a report or dashboard (https://learn.microsoft.com/en-us/power-bi/consumer/end-user-comment)`},268:{question:`Tiene dos bases de datos de Azure SQL que contienen las mismas tablas y columnas. Para cada base de datos, crea una consulta que recupera datos de una tabla denominada Customers.

Debe reunir las tablas Customer en una sola tabla. La solución debe minimizar el tamaño del modelo de datos y admitir la actualización programada (scheduled refresh) en powerbi.com.

¿Qué debe hacer? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-268.png`,answers:{"Opción que se debe usar para reunir las tablas Customer":{1:`Append Queries`,2:`Append Queries as New`,3:`Merge Queries`,4:`Merge Queries as New`},"Acción que se debe realizar en las dos consultas originales de base de datos SQL":{1:`Eliminar las consultas.`,2:`Deshabilitar la inclusión de la consulta en la actualización (refresh) del informe.`,3:`Deshabilitar la carga de la consulta en el modelo de datos.`,4:`Duplicar las consultas.`}}},answer:{"Opción que se debe usar para reunir las tablas Customer":`2`,"Acción que se debe realizar en las dos consultas originales de base de datos SQL":`3`},alert:``,explanation:`Las dos tablas tienen las mismas columnas, por lo que sus filas se deben apilar: eso es anexar (append), no combinar (merge) (combinar une las tablas en paralelo). Append Queries as New crea una tercera consulta que reúne ambos orígenes y mantiene intactas las consultas originales.

Para minimizar el tamaño del modelo, deshabilite la carga en las dos consultas de origen. Se siguen ejecutando durante la actualización (refresh) para alimentar la consulta anexada, pero solo la tabla resultante se almacena en el modelo. Eliminarlas rompería la consulta anexada, y excluirlas de la actualización del informe dejaría obsoleta la tabla resultante.`,incorrects_explanation:``,referencies:`Microsoft Learn – Append queries (https://learn.microsoft.com/en-us/power-query/append-queries)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},269:{question:`Tiene una carpeta de extracciones mensuales de transacciones. Planea crear un informe para analizar los datos de las transacciones.

Recibe el siguiente mensaje de correo electrónico: "Hola. He puesto 24 archivos de datos de transacciones mensuales en la unidad compartida. Los archivos Transactions201901.csv a Transactions201912.csv tienen el conjunto de columnas más reciente, pero los archivos Transactions201801.csv a Transactions201812.csv tienen un diseño anterior sin los campos adicionales necesarios para el análisis. Cada archivo contiene de 10 a 50 transacciones."

Obtiene datos de la carpeta y selecciona Combine & Load. El cuadro de diálogo Combine Files se muestra en la ilustración.

image/PL-300/PL-300-options-269-1.png

Para cada una de las siguientes afirmaciones, seleccione Sí si la afirmación es verdadera. De lo contrario, seleccione No.

NOTA: Cada selección correcta vale un punto.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-269-2.png`,answers:{1:`La consulta resultante contendrá todas las columnas de las transacciones de 2018.`,2:`La consulta resultante contendrá todas las columnas de las transacciones de 2019.`,3:`Establecer Data Type Detection en Based on first 200 rows mejorará los tiempos de importación.`}},answer:{1:!0,2:!1,3:!0},alert:``,explanation:`Al combinar archivos, Power Query crea una consulta de ejemplo a partir del Sample File seleccionado y aplica esa transformación (incluida la lista de columnas) a todos los archivos. El ejemplo es First file, que es Transactions201801.csv, un archivo de 2018 con el diseño anterior.

Por lo tanto, el resultado contiene todas las columnas de 2018, pero no se incluyen las columnas adicionales que solo existen en los archivos de 2019.

Data Type Detection establecido en Based on entire dataset examina todas las filas para inferir los tipos; Based on first 200 rows examina menos datos y, por lo tanto, reduce el tiempo de importación.`,incorrects_explanation:``,referencies:`Microsoft Learn – Combine files overview (https://learn.microsoft.com/en-us/power-query/combine-files-overview)
Microsoft Learn – Combine CSV files (https://learn.microsoft.com/en-us/power-query/combine-files-csv)`},270:{question:`Recibe datos de ingresos que se deben incluir en informes de Microsoft Power BI. Realiza una carga inicial de los datos desde un origen de Microsoft Excel, como se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-270-1.png

Planea crear varios objetos visuales (visuals) a partir de los datos, incluido un objeto visual que muestre los ingresos divididos por año y producto.

Debe transformar los datos para asegurarse de que puede crear los objetos visuales. La solución debe garantizar que las columnas tengan nombres adecuados para los datos que contienen.

¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-270-2.png`,answers:{1:`Seleccionar Use Headers as First Row.`,2:`Seleccionar Department y Product y aplicar Unpivot Other Columns.`,3:`Seleccionar Use First Rows as Headers.`,4:`Cambiar el nombre de la tercera columna a Year y el de la cuarta columna a Revenue.`,5:`Seleccionar Department y Product y aplicar Unpivot Columns.`,6:`Cambiar el nombre de la tercera columna a Revenue y el de la cuarta columna a Year.`}},answer:[`3`,`2`,`4`],alert:``,explanation:`Los datos tienen un diseño ancho (de tabla de referencias cruzadas) con encabezados genéricos (Column1…Column6) y los encabezados reales en la primera fila.

• Use First Rows as Headers promueve Department, Product, 2016, 2017, 2018 y 2019 a nombres de columna.
• Seleccionar Department y Product y elegir Unpivot Other Columns convierte las columnas de años en dos columnas, Attribute (el año) y Value (los ingresos). Unpivot Other Columns también incorpora automáticamente cualquier columna de año futura.
• Cambie el nombre de la tercera columna (Attribute) a Year y el de la cuarta columna (Value) a Revenue.`,incorrects_explanation:``,referencies:`Microsoft Learn – Promote or demote column headers (https://learn.microsoft.com/en-us/power-query/table-promote-demote-headers)
Microsoft Learn – Unpivot columns (https://learn.microsoft.com/en-us/power-query/unpivot-column)
Microsoft Learn – Rename columns (https://learn.microsoft.com/en-us/power-query/rename-columns)`},271:{question:`Ve una consulta denominada Transactions como se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-271-1.png

La consulta obtiene archivos CSV de una carpeta.

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-271-2.png`,answers:{"Hay [opción] archivos CSV.":{1:`9`,2:`10`,3:`25`,4:`90`,5:`1,000`},"Quitar los duplicados según la columna Date reducirá el conjunto de datos (dataset) a [opción] filas.":{1:`9`,2:`10`,3:`25`,4:`90`,5:`1,000`}},answer_image:`image/PL-300/PL-300-options-271-3.png`},answer:{"Hay [opción] archivos CSV.":`1`,"Quitar los duplicados según la columna Date reducirá el conjunto de datos (dataset) a [opción] filas.":`2`},alert:``,explanation:`La columna Source.Name contiene el nombre del archivo del que procede cada fila. Su perfil de columna muestra 9 valores distintos, por lo que la consulta lee 9 archivos CSV.

La columna Date muestra 10 valores distintos, y el panel Column statistics confirma Count 90, Distinct 10. La consulta tiene 90 filas en total, por lo que la generación de perfiles basada en las primeras 1,000 filas abarca todo el conjunto de datos (dataset). Quitar los duplicados en Date conserva una fila por valor distinto, por lo que quedan 10 filas.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)
Microsoft Learn – Work with duplicate values (https://learn.microsoft.com/en-us/power-query/working-with-duplicates)`},272:{question:`Tiene las tablas que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-272.png

La tabla Impressions contiene aproximadamente 30 millones de registros al mes.

Debe crear un sistema de análisis de anuncios que cumpla los siguientes requisitos:

• Presentar los recuentos de impresiones de anuncios por día, campaña y Site_name. Se requieren los análisis del último año.
• Minimizar el tamaño del modelo de datos.

¿Qué dos acciones debe realizar? Cada respuesta correcta presenta parte de la solución.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Agrupar las impresiones por Ad_id, Site_name e Impression_date. Agregar mediante la función CountRows.`,B:`Crear relaciones uno a varios (one-to-many) entre las tablas.`,C:`Crear una medida (measure) calculada que agregue mediante la función COUNTROWS.`,D:`Crear una tabla calculada (calculated table) que contenga Ad_id, Site_name e Impression_date.`}},answer:[`A`,`B`],alert:`El original indicaba B y C. Una medida (measure) COUNTROWS no reduce el tamaño del modelo; lo que lo minimiza es agrupar las impresiones por Ad_id, Site_name e Impression_date (resumen de datos), por lo que la respuesta correcta es A y B.`,explanation:`El informe solo necesita los recuentos de impresiones por día, campaña y sitio, por lo que las filas de detalle (Impression_id, Impression_time) no son necesarias. Agrupar la tabla Impressions en Power Query por Ad_id, Site_name e Impression_date con una agregación (aggregation) Count Rows reduce aproximadamente 360 millones de filas al año a una fila por anuncio, sitio y día. Esta es la forma más eficaz de minimizar el tamaño del modelo (reducción de datos mediante resumen).

Las relaciones uno a varios (one-to-many) de Campaigns a Ads y de Ads a la tabla de impresiones agrupada permiten segmentar los recuentos por campaña y mantener un modelo similar a una estrella.`,incorrects_explanation:`• C: Una medida (measure) COUNTROWS no agrega almacenamiento, pero no hace nada por reducir el tamaño de la tabla de 30 millones de filas al mes, por lo que el modelo no se minimiza.
• D: Una tabla calculada (calculated table) se almacena además de la tabla de origen, lo que aumenta el tamaño del modelo en lugar de reducirlo.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Group by or summarize rows (https://learn.microsoft.com/en-us/power-query/group-by)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},273:{question:`Su empresa tiene vídeos de formación publicados en Microsoft Stream.

Debe mostrar los vídeos directamente en un panel (dashboard) de Microsoft Power BI.

¿Qué tipo de icono (tile) debe agregar?`,options:{type:`single`,answers:{A:`vídeo`,B:`datos de streaming personalizados`,C:`cuadro de texto`,D:`contenido web`}},answer:`D`,alert:``,explanation:`Microsoft Stream proporciona código HTML para insertar (un <iframe>) para cada vídeo. Un icono (tile) de contenido web acepta HTML, incluidos los iframes, por lo que pegar el código para insertar de Stream representa el reproductor de vídeo directamente en el panel (dashboard).

El icono de vídeo solo acepta direcciones URL de YouTube o Vimeo.`,incorrects_explanation:`• A: El icono (tile) de vídeo solo admite direcciones URL de YouTube y Vimeo, no Microsoft Stream.
• B: Los iconos de datos de streaming personalizados muestran datos en tiempo real de conjuntos de datos (datasets) de streaming, no vídeos.
• C: Un icono de cuadro de texto muestra texto con formato y vínculos; no puede representar vídeo insertado.`,referencies:`Microsoft Learn – Add images, videos, and more to your dashboard (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-add-widget)`},274:{question:`Tiene una API que devuelve más de 100 columnas. A continuación se muestra un ejemplo de nombres de columna:

• client_notified_timestamp
• client_notified_source
• client_notified_sourceid
• client_notified_value
• client_responded_timestamp
• client_responded_source
• client_responded_sourceid
• client_responded_value

Planea incluir solo un subconjunto de las columnas devueltas. Debe quitar todas las columnas que tengan el sufijo sourceid.

¿Cómo debe completar el código M de Power Query? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.

let
    Source = …,
    rawData = Source{[tableId= "clientData"]}[Data],
    removeSources = [Box 1] (rawData,
        [Box 2] (Table.ColumnNames(rawData),
            each [Box 3] (_, "sourceid")))
in
    removeSources`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-274.png`,answers:{"Box 1":{1:`Table.CombineColumn`,2:`Table.FindText`,3:`Table.FromList`,4:`Table.RemoveColumns`},"Box 2":{1:`List.Contains`,2:`List.Select`,3:`Table.FindText`,4:`Table.FromList`},"Box 3":{1:`Text.Contains`,2:`Text.EndsWith`,3:`Text.From`,4:`Text.StartsWith`}}},answer:{"Box 1":`4`,"Box 2":`2`,"Box 3":`2`},alert:``,explanation:`Table.RemoveColumns quita una lista de columnas de una tabla. La lista se crea tomando todos los nombres de columna con Table.ColumnNames(rawData) y conservando solo los que cumplen una condición con List.Select. La condición each Text.EndsWith(_, "sourceid") devuelve true para los nombres que terminan en sourceid.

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
Microsoft Learn – Text.EndsWith (https://learn.microsoft.com/en-us/powerquery-m/text-endswith)`},275:{question:`Está creando un conjunto de datos (dataset) a partir de un archivo JSON que contiene una matriz de documentos.

Debe importar los atributos como columnas de todos los documentos del archivo JSON. La solución debe garantizar que los atributos de fecha se puedan usar como jerarquías de fechas (date hierarchies) en los informes de Microsoft Power BI.

¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-275.png`,answers:{1:`Expandir las columnas.`,2:`Expandir los registros.`,3:`Agregar columnas que usen conversiones de tipos de datos.`,4:`Establecer los tipos de datos.`,5:`Convertir la lista en una tabla.`}},answer:[`5`,`1`,`4`],alert:`Duda entre "Expandir las columnas" y "Expandir los registros": ambas describen la expansión de la columna de registros creada tras convertir la lista en una tabla. Se mantiene la respuesta original.`,explanation:`Power Query abre una matriz JSON como una lista de registros.

• Convierta la lista en una tabla (To Table): esto genera una tabla con una sola columna que contiene un registro por documento.
• Expanda esa columna (el icono de expandir de la columna de registros) para convertir los campos del registro en columnas individuales para todos los documentos.
• Establezca los tipos de datos: cambie los atributos de fecha de texto a Date o Date/Time para que Power BI pueda crear jerarquías de fechas (date hierarchies).`,incorrects_explanation:``,referencies:`Microsoft Learn – JSON connector (https://learn.microsoft.com/en-us/power-query/connectors/json)
Microsoft Learn – Data types in Power Query (https://learn.microsoft.com/en-us/power-query/data-types)`},276:{question:`Importa dos tablas de Microsoft Excel denominadas Customer y Address en Power Query.

Customer contiene las siguientes columnas:

• Customer ID
• Customer Name
• Phone
• Email Address
• Address ID

Address contiene las siguientes columnas:

• Address ID
• Address Line 1
• Address Line 2
• City
• State/Region
• Country
• Postal Code

Las columnas Customer ID y Address ID representan filas únicas.

Debe crear una consulta que tenga una fila por cliente. Cada fila debe contener City, State/Region y Country de cada cliente.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Combinar (merge) las tablas Customer y Address.`,B:`Transponer (transpose) las tablas Customer y Address.`,C:`Agrupar las tablas Customer y Address por la columna Address ID.`,D:`Anexar (append) las tablas Customer y Address.`}},answer:`A`,alert:``,explanation:`Agregar columnas de una tabla relacionada es una combinación (join), que Power Query realiza con Merge Queries. Combinar (merge) Customer con Address por Address ID (combinación left outer) y, a continuación, expandir City, State/Region y Country genera una fila por cliente con los campos de dirección necesarios.`,incorrects_explanation:`• B: Transponer (transpose) intercambia filas y columnas dentro de una sola tabla; no reúne dos tablas.
• C: Group By agrega filas; no incorpora columnas de otra tabla.
• D: Anexar (append) apila filas de tablas con la misma estructura; estas tablas tienen columnas diferentes.`,referencies:`Microsoft Learn – Merge queries overview (https://learn.microsoft.com/en-us/power-query/merge-queries-overview)
Microsoft Learn – Append queries (https://learn.microsoft.com/en-us/power-query/append-queries)`},277:{question:`Tiene un modelo de datos de Microsoft Power BI que contiene tres tablas denominadas Orders, Date y City. Hay una relación uno a varios (one-to-many) entre Date y Orders y entre City y Orders.

El modelo contiene dos roles de seguridad de nivel de fila (row-level security, RLS) denominados Role1 y Role2. Role1 contiene el siguiente filtro:

City[State Province] = "Kentucky"

Role2 contiene el siguiente filtro:

Date[Calendar Year] = 2020

Si un usuario es miembro de Role1 y de Role2, ¿qué datos verá en un informe que use el modelo?`,options:{type:`single`,answers:{A:`El usuario verá los datos en los que el valor de State Province sea Kentucky y Calendar Year sea 2020.`,B:`El usuario verá los datos en los que el valor de State Province sea Kentucky o Calendar Year sea 2020.`,C:`El usuario verá solo los datos en los que el valor de State Province sea Kentucky.`,D:`El usuario recibirá un error y no podrá ver los datos en el informe.`}},answer:`B`,alert:``,explanation:`Los roles de RLS son aditivos: cuando un usuario pertenece a varios roles, ve la unión de los datos permitidos por cada rol. Por lo tanto, el usuario ve todos los pedidos de Kentucky (de cualquier año) más todos los pedidos de 2020 (de cualquier estado), lo que equivale a un OR entre los dos filtros.`,incorrects_explanation:`• A: Los filtros de los roles no se intersecan (AND); varios roles producen una unión.
• C: Esto ignora las filas concedidas por Role2.
• D: La pertenencia a varios roles se admite y no genera ningún error.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Row-level security (RLS) guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance)`},278:{question:`Tiene un modelo de datos de Microsoft Power BI que contiene tres tablas denominadas Sales, Product y Date. La tabla Sales tiene una medida (measure) existente denominada Total Sales que suma las ventas totales de la tabla Sales.

Debe escribir un cálculo que devuelva el porcentaje de las ventas totales que representa un valor seleccionado de ProductCategoryName. El cálculo debe respetar las segmentaciones de datos (slicers) de ProductCategoryName y debe mostrar el porcentaje de las ventas totales visibles. Por ejemplo, si hay cuatro valores de ProductCategoryName y un usuario excluye uno mediante un filtro, una tabla que muestre ProductCategoryName y el cálculo debe sumar el 100 por ciento.

¿Cómo debe completar el cálculo? Para responder, arrastre los valores adecuados a los destinos correctos. Cada valor puede usarse una vez, más de una vez o ninguna.

NOTA: Cada selección correcta vale un punto.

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

DIVIDE realiza una división segura de las ventas de la categoría actual entre el denominador.

El denominador usa CALCULATE con ALLSELECTED(Product[ProductCategoryName]): esto quita el filtro procedente de la fila actual del objeto visual (visual), pero mantiene los filtros aplicados desde fuera del objeto visual, como las segmentaciones de datos (slicers). Por lo tanto, el denominador es el total de las categorías visibles y los porcentajes suman 100%. Usar ALL ignoraría la segmentación de datos y el total ya no sería 100%.`,incorrects_explanation:``,referencies:`Microsoft Learn – ALLSELECTED function (DAX) (https://learn.microsoft.com/en-us/dax/allselected-function-dax)
Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – DIVIDE function (DAX) (https://learn.microsoft.com/en-us/dax/divide-function-dax)`},279:{question:`Está usando informes existentes para crear un panel (dashboard) que se verá con frecuencia en modo vertical en teléfonos móviles.

Debe crear el panel.

¿Qué cuatro acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-279.png`,answers:{1:`Anclar elementos de los informes al panel (dashboard).`,2:`Reorganizar, cambiar el tamaño o quitar elementos de la vista de teléfono.`,3:`Cambiar la vista del panel (dashboard) a Phone view.`,4:`Abrir el panel (dashboard).`,5:`Crear un diseño para teléfono para los informes existentes.`}},answer:[`1`,`4`,`3`,`2`],alert:`El original tenía "Crear un diseño para teléfono para los informes existentes" como cuarto paso, lo que contradice su propia explicación (el diseño móvil (mobile layout) del panel (dashboard) se edita en Phone view). El cuarto paso correcto es "Reorganizar, cambiar el tamaño o quitar elementos de la vista de teléfono".`,explanation:`Un panel (dashboard) se crea anclando objetos visuales (visuals) de informes existentes. Después se abre el panel, se cambia de Web view a Phone view (modo de edición) y, en la vista de teléfono, se reorganizan, se cambian de tamaño o se quitan iconos (tiles) para crear un diseño adecuado para el modo vertical.

Crear un diseño para teléfono para los informes se aplica a los informes, no al panel, por lo que no forma parte de esta secuencia.`,incorrects_explanation:``,referencies:`Microsoft Learn – Optimize a dashboard for mobile phones (https://learn.microsoft.com/en-us/power-bi/create-reports/service-create-dashboard-mobile-phone)
Microsoft Learn – Pin a tile to a Power BI dashboard from a report (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-pin-tile-from-report)`},280:{question:`Tiene una tabla que contiene las tres columnas siguientes:

• City
• Total Sales
• Occupation

Debe crear una visualización de elementos influyentes clave (key influencers) como se muestra en la ilustración.

image/PL-300/PL-300-options-280-1.png

¿Cómo debe configurar la visualización? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-280-2.png`,answers:{Analyze:{1:`City`,2:`Occupation`,3:`Total Sales`},"Explain by":{1:`City`,2:`Occupation`,3:`Total Sales`},"Expand by":{1:`City`,2:`Occupation`,3:`Total Sales`}}},answer:{Analyze:`3`,"Explain by":`2`,"Expand by":`1`},alert:``,explanation:`El objeto visual (visual) pregunta "What influences Total Sales to Increase", por lo que Total Sales es el campo de Analyze.

El elemento influyente que se muestra es "Occupation is Professional", por lo que Occupation debe estar en Explain by.

Expand by establece el nivel de detalle con el que se analiza una medida (measure) o un campo resumido. Como Total Sales se analiza como medida, City se coloca en Expand by para definir la granularidad del análisis sin que se notifique como elemento influyente.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create key influencers visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-influencers)`},281:{question:`Tiene el conjunto de datos (dataset) que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-281.png

Debe asegurarse de que el objeto visual (visual) muestre solo las 10 ciudades que tienen el mayor beneficio de ventas.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Agregar un filtro Top N al objeto visual (visual).`,B:`Configurar la medida (measure) Sales Profit para que use la función RANKX.`,C:`Agregar una columna calculada (calculated column) a la tabla que use la función TOPN. En el objeto visual (visual), reemplazar Sales Profit por la columna calculada.`,D:`Agregar una columna calculada (calculated column) a la tabla que devuelva el nombre de la ciudad si la ciudad está entre las 10 primeras; de lo contrario, la columna calculada devolverá "Not in Top 10". En el objeto visual (visual), reemplazar Sales Profit por la columna calculada.`}},answer:`A`,alert:``,explanation:`En el panel Filters, establezca el tipo de filtro de City en Top N, muestre los elementos Top 10 y use Sales Profit como campo By value. Esta es la forma integrada y sin código de mostrar solo las 10 ciudades principales, y sigue siendo dinámica con otros filtros.`,incorrects_explanation:`• B: Cambiar Sales Profit para que use RANKX devolvería una clasificación en lugar del beneficio y seguiría requiriendo un filtro para conservar solo las 10 primeras.
• C: TOPN devuelve una tabla, no un valor escalar, por lo que no se puede usar directamente como valor de una columna calculada (calculated column) para reemplazar Sales Profit.
• D: El objeto visual (visual) agruparía las demás ciudades en "Not in Top 10" y perdería los valores de Sales Profit; esto agrega complejidad sin cumplir el requisito.`,referencies:`Microsoft Learn – Add a filter to a report in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter)
Microsoft Learn – Filter types in Power BI reports (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-filter-types)`},282:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Tiene un gráfico de barras agrupadas (clustered bar chart) que contiene una medida (measure) denominada Salary como valor y un campo denominado Employee como eje. Salary está presente en los datos como un importe numérico que representa dólares estadounidenses.

Debe crear una línea de referencia (reference line) para mostrar qué empleados están por encima de la mediana salarial.

Solución: Crea una línea de promedio mediante la medida Salary.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`El promedio (la media) y la mediana son estadísticas diferentes. Las distribuciones de salarios suelen ser asimétricas, por lo que la línea de promedio puede estar lejos de la mediana. Para mostrar la mediana, use una línea Median o una línea Percentile al 50% desde el panel Analytics.`,incorrects_explanation:`• A: Una línea de promedio muestra la media, no la mediana, por lo que no cumple el objetivo.`,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane)`},283:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Tiene un gráfico de barras agrupadas (clustered bar chart) que contiene una medida (measure) denominada Salary como valor y un campo denominado Employee como eje. Salary está presente en los datos como un importe numérico que representa dólares estadounidenses.

Debe crear una línea de referencia (reference line) para mostrar qué empleados están por encima de la mediana salarial.

Solución: Crea una línea de percentil mediante la medida Salary y establece el percentil en 50%.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`La mediana es, por definición, el percentil 50. Una línea Percentile del panel Analytics, basada en Salary y establecida en 50%, dibuja una línea en el salario mediano, por lo que los empleados cuyas barras sobrepasan la línea están por encima de la mediana.`,incorrects_explanation:`• B: Una línea de percentil del 50% equivale a una línea de mediana, por lo que la solución cumple el objetivo.`,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane)`},284:{question:`Tiene una consulta denominada Customer que importa archivos CSV desde un lago de datos (data lake). La consulta contiene 500 filas como se muestra en la ilustración.

image/PL-300/PL-300-options-284-1.png

Cada archivo contiene los deltas de las filas nuevas o modificadas de cada carga en el lago de datos. Varios archivos pueden tener el mismo identificador de cliente.

Debe conservar solo la última fila modificada de cada identificador de cliente.

¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-284-2.png`,answers:{1:`Filtrar la consulta Customer con Modified Date is Latest.`,2:`Combinar (merge) la consulta CustomerGrouped en la consulta Customer según Customer ID y Modified Date mediante una combinación left outer (left outer join).`,3:`Quitar los duplicados de la columna Customer ID.`,4:`Duplicar la consulta Customer y denominar CustomerGrouped a la nueva consulta.`,5:`Agrupar la consulta CustomerGrouped por Customer ID y generar el valor máximo de Modified Date en una columna denominada Modified Date.`,6:`Combinar (merge) las dos consultas según Customer ID y Modified Date mediante una combinación inner (inner join).`}},answer:[`4`,`5`,`6`],alert:``,explanation:`Este es el patrón de "agrupar y combinar (merge)" para conservar la fila más reciente por clave.

• Duplique la consulta para poder calcular la fecha más reciente por cliente por separado de las filas de detalle.
• Agrupe CustomerGrouped por Customer ID con Max de Modified Date: una fila por cliente con su fecha de modificación más reciente.
• Combine Customer con CustomerGrouped por Customer ID y Modified Date mediante una combinación inner (inner join): solo se conservan las filas de detalle que coinciden con la fecha más reciente de cada cliente.

Una combinación left outer conservaría todas las filas, y Remove Duplicates en Customer ID conserva la primera aparición, que no se garantiza que sea la más reciente.`,incorrects_explanation:``,referencies:`Microsoft Learn – Group by or summarize rows (https://learn.microsoft.com/en-us/power-query/group-by)
Microsoft Learn – Inner join (https://learn.microsoft.com/en-us/power-query/merge-queries-inner)
Microsoft Learn – Merge queries overview (https://learn.microsoft.com/en-us/power-query/merge-queries-overview)`},285:{question:`Tiene el gráfico de líneas (line chart) que se muestra en la ilustración.

image/PL-300/PL-300-options-285-1.png

Debe modificar el gráfico para cumplir los siguientes requisitos:

• Identificar los meses que tienen recuentos de pedidos por encima de la media.
• Mostrar el recuento medio mensual de pedidos.

¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-285-2.png`,answers:{1:`Crear una medida rápida (quick measure) de promedio móvil de 12 meses y agregar la medida al valor del gráfico de líneas (line chart).`,2:`Desde el panel Analytics, agregar una línea Median.`,3:`Seleccionar el gráfico de líneas (line chart).`,4:`Desde el panel Analytics, agregar una línea Average.`,5:`Activar las etiquetas de datos (data labels) para la nueva línea.`}},answer:[`3`,`4`,`5`],alert:``,explanation:`El panel Analytics solo está disponible para el objeto visual (visual) seleccionado, por lo que primero debe seleccionar el gráfico de líneas (line chart). Una línea Average dibuja la media de los recuentos mensuales de pedidos, por lo que los meses situados por encima de la línea están por encima de la media. Activar la etiqueta de datos (data label) de esa línea muestra el valor de la media.

Una línea Median no muestra la media, y un promedio móvil de 12 meses es una medida (measure) diferente.`,incorrects_explanation:``,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane)`},286:{question:`Tiene un informe de Microsoft Power BI. El tamaño del archivo PBIX es de 550 MB. Se accede al informe mediante un área de trabajo (workspace) de la aplicación (app) en capacidad (capacity) compartida de powerbi.com.

El informe usa un conjunto de datos (dataset) importado que contiene una tabla de hechos (fact table). La tabla de hechos contiene 12 millones de filas. El conjunto de datos está programado para actualizarse dos veces al día, a las 08:00 y a las 17:00.

El informe es una sola página que contiene 15 objetos visuales (visuals) de AppSource y 10 objetos visuales predeterminados.

Los usuarios dicen que el informe tarda en cargar los objetos visuales cuando acceden al informe e interactúan con él.

Debe recomendar una solución para mejorar el rendimiento del informe.

¿Qué debe recomendar?`,options:{type:`single`,answers:{A:`Cambiar las medidas (measures) DAX para que usen funciones iteradoras.`,B:`Reemplazar los objetos visuales (visuals) predeterminados por objetos visuales de AppSource.`,C:`Cambiar el conjunto de datos (dataset) importado a DirectQuery.`,D:`Quitar las columnas no utilizadas de las tablas del modelo de datos.`}},answer:`D`,alert:``,explanation:`El modelo es grande (550 MB) e importado. Quitar las columnas sin usar es una técnica principal de reducción de datos: reduce el modelo VertiPaq en memoria, lo que hace que el modelo se cargue y se consulte más rápido y mejora la representación y la interacción de los objetos visuales (visuals).`,incorrects_explanation:`• A: Las funciones de iterador (SUMX, etc.) evalúan fila por fila y, por lo general, no son más rápidas que las agregaciones (aggregations) simples.
• B: Los objetos visuales (visuals) de AppSource (personalizados) suelen ser más lentos que los integrados; agregar más no ayudaría.
• C: DirectQuery envía consultas al origen en cada interacción y suele ser más lento que un modelo Import.`,referencies:`Microsoft Learn – Optimization guide for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-optimization)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},287:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Está modelando datos mediante Microsoft Power BI. Parte del modelo de datos es una tabla grande de Microsoft SQL Server denominada Order que tiene más de 100 millones de registros.

Durante el proceso de desarrollo, debe importar una muestra de los datos de la tabla Order.

Solución: Desde Power Query Editor, importa la tabla y, a continuación, agrega un paso de filtro a la consulta.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:`Pregunta ambigua: con el plegado de consultas (query folding), el filtro se enviaría a SQL Server y solo se cargaría la muestra, lo que haría defendible el "Sí". Se mantiene "No", que es la respuesta habitual en la serie (el filtro se debe aplicar en el origen, por ejemplo, con una consulta SQL nativa).`,explanation:`La respuesta esperada en esta serie es No: la solución importa primero toda la tabla Order y solo después la filtra, por lo que no importa únicamente una muestra de los datos. El enfoque recomendado es limitar los datos en el origen desde el principio, por ejemplo, con una consulta SQL nativa (SELECT TOP n ... o una cláusula WHERE) o un filtro controlado por parámetros.

Tenga en cuenta que, con un origen de SQL Server, un paso de filtro normalmente se pliega en la consulta de origen, por lo que en la práctica solo se cargarían las filas filtradas. Por eso algunas fuentes consideran aceptable esta solución.`,incorrects_explanation:`• A: La solución comienza importando toda la tabla de 100 millones de filas en lugar de recuperar solo una muestra del origen.`,referencies:`Microsoft Learn – Query folding overview (https://learn.microsoft.com/en-us/power-query/query-folding-basics)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},288:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Crea un parámetro denominado DataSourceExcel que contiene el nombre de archivo y la ubicación de un origen de datos (data source) de Microsoft Excel.

Debe actualizar la consulta para que haga referencia al parámetro en lugar de a varias copias de la ubicación codificadas de forma rígida en cada definición de consulta.

Solución: Modifica el paso de origen de las consultas para usar DataSourceExcel como ruta del archivo.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`Los parámetros de Power Query están pensados para centralizar valores como las rutas de archivo. Cambiar el paso Source de cada consulta para usar el parámetro (por ejemplo, Excel.Workbook(File.Contents(DataSourceExcel), null, true)) elimina las rutas codificadas de forma rígida. Cualquier cambio posterior de ubicación solo requiere actualizar el valor del parámetro.`,incorrects_explanation:`• B: Hacer referencia al parámetro en el paso Source es exactamente la forma en que los parámetros reemplazan las rutas de origen de datos (data source) codificadas de forma rígida.`,referencies:`Microsoft Learn – Using parameters (https://learn.microsoft.com/en-us/power-query/power-query-query-parameters)
Microsoft Learn – Excel.Workbook (https://learn.microsoft.com/en-us/powerquery-m/excel-workbook)`},289:{question:`Tiene un informe de Power BI.

Debe crear una tabla calculada (calculated table) que devuelva los 100 clientes con mayor gasto.

¿Cómo debe completar la expresión DAX? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.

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

SUMMARIZE agrupa FactTransaction por Customer ID y agrega una columna Sales con el total gastado por cada cliente. TOPN devuelve las 100 primeras filas de esa tabla ordenadas por [Sales], y DESC hace que el orden sea descendente para que se devuelvan los clientes con mayor gasto.`,incorrects_explanation:``,referencies:`Microsoft Learn – TOPN function (DAX) (https://learn.microsoft.com/en-us/dax/topn-function-dax)
Microsoft Learn – SUMMARIZE function (DAX) (https://learn.microsoft.com/en-us/dax/summarize-function-dax)`},290:{question:`Tiene un inquilino (tenant) de Power BI. Tiene informes que usan conjuntos de datos (datasets) financieros y se exportan como archivos PDF.

Debe asegurarse de que los informes estén cifrados.

¿Qué debe implementar?`,options:{type:`single`,answers:{A:`certificaciones de conjuntos de datos (datasets)`,B:`seguridad de nivel de fila (row-level security, RLS)`,C:`etiquetas de confidencialidad (sensitivity labels)`,D:`directivas (policies) de Microsoft Intune`}},answer:`C`,alert:``,explanation:`Las etiquetas de confidencialidad (sensitivity labels) de Microsoft Purview Information Protection se pueden aplicar a los informes de Power BI. Cuando un informe se exporta a un formato compatible, como PDF, Excel o PowerPoint, la etiqueta se aplica al archivo exportado y se hace cumplir su configuración de protección, incluido el cifrado.`,incorrects_explanation:`• A: La certificación es una aprobación (endorsement) que marca el contenido de confianza; no cifra nada.
• B: RLS restringe las filas que los usuarios pueden ver en el modelo; no cifra los archivos exportados.
• D: Intune administra dispositivos y aplicaciones (apps); no aplica cifrado a los archivos exportados desde Power BI.`,referencies:`Microsoft Learn – Sensitivity labels in Power BI (https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-security-sensitivity-label-overview)
Microsoft Learn – Endorse your content (https://learn.microsoft.com/en-us/fabric/fundamentals/endorsement-promote-certify)`},291:{question:`Crea un informe mediante Microsoft Power BI Desktop. El informe usa datos de un cubo de Microsoft SQL Server Analysis Services (SSAS) ubicado en la red interna de su empresa. Planea publicar el informe en el servicio Power BI.

¿Qué debe implementar para asegurarse de que los usuarios que consumen el informe desde el servicio Power BI tengan los datos más actualizados del cubo?`,options:{type:`single`,answers:{A:`una suscripción (subscription)`,B:`una actualización programada (scheduled refresh) del conjunto de datos (dataset)`,C:`una fuente de OData`,D:`una puerta de enlace de datos local (on-premises data gateway)`}},answer:`D`,alert:``,explanation:`Un informe que se conecta a un cubo SSAS local normalmente usa una conexión dinámica (live connection): no se importan datos y cada objeto visual (visual) envía consultas al cubo.

Una vez publicado el informe, el servicio Power BI (en la nube) debe llegar al servidor SSAS local. La puerta de enlace de datos local (on-premises data gateway) proporciona ese puente seguro, por lo que los usuarios siempre ven los datos actuales del cubo.`,incorrects_explanation:`• A: Una suscripción (subscription) envía por correo electrónico una instantánea de un informe según una programación; no proporciona conectividad ni datos actualizados.
• B: La actualización programada (scheduled refresh) se aplica a los modelos Import. Con una conexión dinámica (live connection) no se importa nada, e incluso una actualización de importación desde un origen local necesitaría a su vez una puerta de enlace (gateway).
• C: Una fuente de OData es un tipo de origen de datos (data source), no una forma de conectar el servicio a un cubo SSAS local.`,referencies:`Microsoft Learn – What is an on-premises data gateway? (https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem)
Microsoft Learn – Connect to SSAS multidimensional models in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-ssas-multidimensional)`},292:{question:`Tiene un panel de Power BI (Power BI dashboard) que supervisa la calidad de los procesos de fabricación. El panel contiene los siguientes elementos:

• Un gráfico de líneas (line chart) que muestra el número de productos defectuosos fabricados por día.
• Un objeto visual (visual) de KPI que muestra el porcentaje diario actual de productos defectuosos fabricados.

Debe recibir una notificación cuando el porcentaje diario de productos defectuosos fabricados supere el 3%.

¿Qué debe crear?`,options:{type:`single`,answers:{A:`un objeto visual (visual) de Q&A`,B:`una suscripción (subscription)`,C:`un objeto visual (visual) de narración inteligente (smart narrative)`,D:`una alerta`}},answer:`D`,alert:``,explanation:`Las alertas de datos (data alerts) del servicio Power BI le notifican cuando un valor de un icono (tile) del panel (dashboard) supera un umbral establecido o cae por debajo de él. Las alertas se pueden establecer en iconos de tarjeta (card), KPI y medidor (gauge).

Establecer una alerta en el icono de KPI con la condición "por encima de 0.03 (3%)" envía una notificación (Notification Center y, opcionalmente, correo electrónico) cada vez que los datos se actualizan y superan el umbral.`,incorrects_explanation:`• A: Un objeto visual (visual) de Q&A permite a los usuarios hacer preguntas en lenguaje natural; no envía notificaciones.
• B: Una suscripción (subscription) envía instantáneas del informe o del panel (dashboard) según una programación fija, no cuando se cumple una condición de los datos.
• C: Un objeto visual de narración inteligente (smart narrative) genera resúmenes de texto dentro de un informe; no notifica a los usuarios.`,referencies:`Microsoft Learn – Set data alerts in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts)`},293:{question:`Está preparando un informe financiero en Power BI. Se conecta a los datos almacenados en una hoja de cálculo de Microsoft Excel mediante Power Query Editor, como se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-293-1.png

Debe preparar los datos para admitir lo siguiente:

• Visualizaciones que incluyan todas las medidas (measures) de los datos a lo largo del tiempo
• Cálculos interanuales para todas las medidas

¿Qué cuatro acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-293-2.png`,answers:{1:`Cambiar el nombre de la columna Attribute a Year`,2:`Cambiar el nombre de la columna Measure a Year`,3:`Usar la primera fila como encabezados`,4:`Usar los encabezados como primera fila`,5:`Anular la dinamización (unpivot) de todas las columnas excepto Measure`,6:`Transponer (transpose) la tabla`,7:`Cambiar el tipo de datos de la columna Year a Date`}},answer:[`3`,`5`,`1`,`7`],alert:``,explanation:`Los datos tienen un diseño ancho (de tabla de referencias cruzadas): la primera fila contiene los encabezados reales (Measure, 2016…2020) y cada año es una columna independiente.

• Usar la primera fila como encabezados: promueve Measure y los años a nombres de columna.
• Anular la dinamización (unpivot) de todas las columnas excepto Measure (Unpivot Other Columns): convierte las columnas de años en filas y genera las columnas Attribute (el año) y Value.
• Cambiar el nombre de la columna Attribute a Year: da a la columna un nombre significativo.
• Cambiar el tipo de datos de la columna Year a Date: los valores de año son texto después de anular la dinamización; un tipo de fecha permite la ordenación, una relación con una tabla de fechas (date table) y cálculos de inteligencia de tiempo (time intelligence) (interanuales).

Transponer la tabla o cambiar el nombre de la columna Measure a Year no generaría el formato largo requerido.`,incorrects_explanation:``,referencies:`Microsoft Learn – Unpivot columns (https://learn.microsoft.com/en-us/power-query/unpivot-column)
Microsoft Learn – Promote or demote column headers (https://learn.microsoft.com/en-us/power-query/table-promote-demote-headers)
Microsoft Learn – Data types in Power Query (https://learn.microsoft.com/en-us/power-query/data-types)`},294:{question:`Tiene el linaje (lineage) de datos que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-294-1.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-294-2.png`,answers:{"El conjunto de datos (dataset) CONTOSO lo consume directamente el [opción].":{1:`informe CONTOSO BIKES`,2:`panel (dashboard) CONTOSO`,3:`panel (dashboard) Realtime`},"El panel (dashboard) Realtime depende de [opción].":{1:`un conjunto de datos (dataset)`,2:`dos conjuntos de datos (datasets)`,3:`tres conjuntos de datos (datasets)`,4:`cuatro conjuntos de datos (datasets)`}}},answer:{"El conjunto de datos (dataset) CONTOSO lo consume directamente el [opción].":`1`,"El panel (dashboard) Realtime depende de [opción].":`3`},alert:`El original indicaba "dos conjuntos de datos (datasets)" para la segunda lista desplegable. En la ilustración, el panel (dashboard) Realtime recibe conexiones de images, de tweets y también del informe CONTOSO BIKES (basado en el conjunto de datos CONTOSO), por lo que depende de tres conjuntos de datos.`,explanation:`En la vista de linaje (lineage), las conexiones fluyen de izquierda a derecha. La única flecha que sale del conjunto de datos (dataset) CONTOSO va al informe CONTOSO BIKES, por lo que el informe es su consumidor directo. Los paneles (dashboards) CONTOSO y Realtime consumen el conjunto de datos solo de forma indirecta, mediante iconos (tiles) anclados desde ese informe.

El panel (dashboard) Realtime recibe tres conexiones: del conjunto de datos images, del conjunto de datos tweets y del informe CONTOSO BIKES (que se basa en el conjunto de datos CONTOSO). Por lo tanto, el panel depende de tres conjuntos de datos: images, tweets y CONTOSO.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data lineage (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-data-lineage)`},295:{question:`Tiene un objeto visual (visual) de Q&A que muestra información de una tabla denominada Carriers, como se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-295.png

Debe asegurarse de que los usuarios puedan hacer preguntas con el término airline o carrier. La solución debe minimizar los cambios en el modelo de datos.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Agregar una consulta duplicada denominada Airline.`,B:`Agregar airline como sinónimo (synonym) de carrier.`,C:`Cambiar el nombre de la columna carrier a airline en la consulta Carriers.`,D:`Cambiar el nombre de la consulta de Carriers a airlines.`}},answer:`B`,alert:``,explanation:`Q&A reconoce términos alternativos mediante sinónimos (synonyms) definidos en tablas y columnas (en las propiedades de Model view o en la página Q&A setup > Field synonyms). Agregar airline como sinónimo de carrier permite a los usuarios usar cualquiera de los dos términos, sin cambiar el nombre ni duplicar nada en el modelo.`,incorrects_explanation:`• A: Una consulta duplicada agrega una tabla redundante y aumenta el tamaño y la complejidad del modelo.
• C: Cambiar el nombre de la columna haría que airline funcionara, pero carrier dejaría de ser el nombre del campo, y además cambia el modelo.
• D: Cambiar el nombre de la consulta modifica el modelo y no asigna airline a la columna carrier.`,referencies:`Microsoft Learn – Intro to Q&A tooling to train Power BI Q&A (https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-tooling-intro)
Microsoft Learn – Best practices to optimize Q&A in Power BI (https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-best-practices)`},296:{question:`En Power BI Desktop, está creando un informe de ventas que contiene dos tablas. Ambas tablas tienen configurada la seguridad de nivel de fila (row-level security, RLS). Debe crear una relación entre las tablas. La solución debe garantizar que el filtrado cruzado bidireccional (bidirectional) respete la configuración de RLS.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Crear una relación activa entre las tablas y seleccionar Assume referential integrity.`,B:`Crear una relación inactiva (inactive relationship) entre las tablas y seleccionar Assume referential integrity.`,C:`Crear una relación inactiva (inactive relationship) entre las tablas y seleccionar Apply security filter in both directions.`,D:`Crear una relación activa entre las tablas y seleccionar Apply security filter in both directions.`}},answer:`D`,alert:``,explanation:`De forma predeterminada, los filtros de RLS se propagan en una sola dirección aunque la dirección del filtro cruzado (cross-filter direction) de la relación sea Both. Para que los filtros de seguridad se propaguen en ambas direcciones, la relación debe estar activa, establecida en Both y tener seleccionada la opción Apply security filter in both directions.`,incorrects_explanation:`• A: Assume referential integrity es una configuración de rendimiento de DirectQuery; no afecta a la propagación de RLS.
• B: Una relación inactiva (inactive relationship) no propaga filtros, y Assume referential integrity no está relacionado con RLS.
• C: Una relación inactiva no propaga filtros (incluidos los filtros de seguridad), por lo que la opción no tiene ningún efecto.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Bi-directional relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering)`},297:{question:`Tiene un informe que incluye una visualización de tarjeta (card). Debe aplicar el siguiente formato condicional (conditional formatting) a la tarjeta y minimizar a la vez el esfuerzo de diseño:

• Para los valores mayores o iguales que 100, la fuente de la etiqueta de datos (data label) debe ser de color rojo oscuro.
• Para los valores menores que 100, la fuente de la etiqueta de datos debe ser de color gris oscuro.

¿Qué tipo de formato debe usar?`,options:{type:`single`,answers:{A:`Color scale`,B:`Rules`,C:`Field value`}},answer:`B`,alert:``,explanation:`El estilo de formato Rules permite definir intervalos de valores (p. ej., >= 100 y < 100) y asignar un color específico a cada uno, directamente en el cuadro de diálogo de formato condicional (conditional formatting), sin escribir DAX.`,incorrects_explanation:`• A: Color scale aplica un degradado entre los valores mínimo y máximo, no dos colores distintos a partir de un umbral.
• C: Field value requiere una columna o medida (measure) que devuelva un color, es decir, trabajo adicional de DAX.`,referencies:`Microsoft Learn – Apply conditional formatting in tables and matrixes (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting)`},298:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Para su comodidad, el escenario se repite en cada pregunta. Cada pregunta presenta un objetivo y opciones de respuesta diferentes, pero el texto del escenario es exactamente el mismo en cada pregunta de esta serie.

Inicio del escenario repetido.

Tiene una base de datos de Microsoft SQL Server que tiene las tablas que se muestran en la ilustración Database Diagram.

image/PL-300/PL-300-options-298-1.png

Planea desarrollar un modelo de Power BI como se muestra en la ilustración Power BI Model.

image/PL-300/PL-300-options-298-2.png

Planea usar Power BI para importar datos de 2013 a 2015. Product[Subcategory] contiene valores NULL.

Fin del escenario repetido.

Implementa el modelo de Power BI. Agrega al modelo otra tabla denominada Territory. En la siguiente tabla se muestra un ejemplo de los datos.

image/PL-300/PL-300-options-298-3.png

Debe crear una relación entre la tabla Territory y la tabla Sales. ¿Qué función debe usar en la consulta de Territory antes de crear la relación?`,options:{type:`single`,answers:{A:`Table.RemoveMatchingRows`,B:`Table.Distinct`,C:`Table.IsDistinct`,D:`Table.ReplaceMatchingRows`}},answer:`B`,alert:``,explanation:`Territory será el lado uno de una relación uno a varios (one-to-many) con Sales por Territory Key, por lo que Territory Key debe ser único. El ejemplo muestra cada clave dos veces (p. ej., 1 = United States y USA, 2 = Canada y Can).

Table.Distinct quita las filas duplicadas; usar su parámetro opcional de ecuación en la columna de clave conserva una fila por clave:

Table.Distinct(Territory, {"Territory Key"})

Esto es lo que genera Remove Duplicates en la columna Territory Key en Power Query Editor.`,incorrects_explanation:`• A: Table.RemoveMatchingRows quita las filas que coinciden con las filas de una lista proporcionada; no desduplica una clave.
• C: Table.IsDistinct solo devuelve true/false para indicar si la tabla es distinta; no cambia los datos.
• D: Table.ReplaceMatchingRows reemplaza filas específicas por valores nuevos; no quita los duplicados.`,referencies:`Microsoft Learn – Table.Distinct (https://learn.microsoft.com/en-us/powerquery-m/table-distinct)
Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},299:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Para su comodidad, el escenario se repite en cada pregunta. Cada pregunta presenta un objetivo y opciones de respuesta diferentes, pero el texto del escenario es exactamente el mismo en cada pregunta de esta serie.

Inicio del escenario repetido.

Tiene una base de datos de Microsoft SQL Server que tiene las tablas que se muestran en la ilustración Database Diagram.

image/PL-300/PL-300-options-299-1.png

Planea desarrollar un modelo de Power BI como se muestra en la ilustración Power BI Model.

image/PL-300/PL-300-options-299-2.png

Planea usar Power BI para importar datos de 2013 a 2015. Product[Subcategory] contiene valores NULL.

Fin del escenario repetido.

Implementa el modelo de Power BI. Debe agregar una medida (measure) para clasificar las ventas totales por producto. Los resultados deben aparecer como se muestra en la siguiente tabla.

image/PL-300/PL-300-options-299-3.png

¿Qué fórmula DAX debe usar?`,options:{type:`single`,answers:{A:`Product Ranking = RANKX ( 'Product', [SalesAmount], , DESC, Skip )`,B:`Product Ranking = RANKX ( ALL ( 'Product' ), [SalesAmount], , DESC, Dense )`,C:`Product Ranking = RANKX ( ALL ( 'Product' ), [SalesAmount], , DESC, Skip )`,D:`Product Ranking = RANKX ( ALL ( 'Product' ), [SalesAmount], , ASC, Dense )`}},answer:`B`,alert:``,explanation:`La salida esperada clasifica primero las ventas más altas (DESC) y, tras el empate en la posición 1 (Product3 y Product2), el siguiente producto obtiene la posición 2, no la 3: no hay huecos, lo que corresponde al tratamiento de empates Dense.

ALL('Product') quita el filtro de producto para que cada producto se compare con todos los productos:

Product Ranking =
RANKX (
    ALL ( 'Product' ),
    [SalesAmount],
    ,
    DESC,
    Dense
)`,incorrects_explanation:`• A: Sin ALL, el argumento de tabla se filtra al producto actual, por lo que todos los productos obtienen la posición 1; Skip también dejaría huecos.
• C: Skip deja huecos después de los empates (1, 1, 3, 4, 4), lo que no coincide con la salida esperada.
• D: ASC asigna la posición 1 a las ventas más bajas.`,referencies:`Microsoft Learn – RANKX function (DAX) (https://learn.microsoft.com/en-us/dax/rankx-function-dax)
Microsoft Learn – ALL function (DAX) (https://learn.microsoft.com/en-us/dax/all-function-dax)`},300:{question:`Administra un modelo de Power BI que tiene tablas denominadas Sales y Product. Debe asegurarse de que un equipo de ventas solo pueda ver los datos que tienen un valor de CountryRegionName de United States y un valor de ProductCategory de Clothing.

¿Qué debe hacer desde Power BI Desktop?`,options:{type:`single`,answers:{A:`Desde Power BI Desktop, crear un rol nuevo que tenga el siguiente filtro: CountryRegionName = "United States" && ProductCategory = "Clothing"`,B:`Agregar los siguientes filtros en Query Editor: CountryRegionName es United States; ProductCategory es Clothing`,C:`Desde Power BI Desktop, crear un rol nuevo que tenga el siguiente filtro: CountryRegionName = "United States"`,D:`Agregar los siguientes filtros a un informe: CountryRegionName es United States; ProductCategory es Clothing`}},answer:`A`,alert:``,explanation:`Restringir lo que puede ver un grupo de usuarios se hace con la seguridad de nivel de fila (row-level security): cree un rol en Power BI Desktop (Modeling > Manage roles) con un filtro DAX que combine ambas condiciones con AND (&&), publique y agregue al equipo de ventas como miembros del rol en el servicio.

En la práctica, cada condición se coloca en la tabla que contiene la columna (p. ej., el filtro de país en Sales o Geography y el filtro de categoría en Product); ambas se deben aplicar para cumplir el requisito.`,incorrects_explanation:`• B: Los filtros de Power Query quitan los datos del modelo para todos, no solo para el equipo de ventas.
• C: El rol filtra solo por país; falta la restricción de categoría de producto.
• D: Los filtros de informe no son un mecanismo de seguridad; los usuarios pueden cambiarlos o acceder a los datos mediante el modelo semántico (semantic model).`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Row-level security (RLS) guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance)`},301:{question:`Su empresa planea usar Power BI para 20 usuarios del departamento de ventas. Los usuarios realizarán las siguientes tareas:

• Acceder a una aplicación de Power BI (Power BI app) publicada
• Modificar informes en un área de trabajo (workspace) de la aplicación
• Compartir paneles (dashboards) creados en My Workspace

Debe identificar qué licencias de Power BI se requieren para las tareas. La solución debe usar las licencias de Power BI (free) siempre que sea posible.

¿Qué licencia debe identificar para cada tarea? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-301.png`,answers:{"Acceder a una aplicación de Power BI (Power BI app) publicada":{1:`Power BI (free)`,2:`Power BI Pro`},"Modificar un informe en un área de trabajo (workspace) de la aplicación (app)":{1:`Power BI (free)`,2:`Power BI Pro`},"Compartir paneles (dashboards) creados en My Workspace":{1:`Power BI (free)`,2:`Power BI Pro`}}},answer:{"Acceder a una aplicación de Power BI (Power BI app) publicada":`1`,"Modificar un informe en un área de trabajo (workspace) de la aplicación (app)":`2`,"Compartir paneles (dashboards) creados en My Workspace":`2`},alert:`La respuesta "free" para acceder a la aplicación (app) solo es válida si el área de trabajo (workspace) está en una capacidad (capacity) Premium/Fabric F64+; la pregunta no lo indica explícitamente, pero es la respuesta esperada.`,explanation:`Consumir contenido (incluidas las aplicaciones (apps)) es posible con una licencia gratuita cuando el área de trabajo (workspace) se hospeda en una capacidad (capacity) Premium (o Fabric F64 o superior). Como se debe usar la licencia gratuita siempre que sea posible, se elige una licencia gratuita para acceder a la aplicación.

Editar informes requiere un rol Contributor (o superior) en un área de trabajo, lo que necesita una licencia Pro (o PPU). Compartir contenido con otros usuarios, incluso desde My Workspace, también requiere una licencia Pro (o PPU).`,incorrects_explanation:``,referencies:`Microsoft Learn – Power BI service features by license type (https://learn.microsoft.com/en-us/power-bi/fundamentals/service-features-license-type)
Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},302:{question:`Tiene un Power BI Report Server local. Planea crear un informe en Power BI Desktop y publicarlo en el servidor de informes.

¿Qué origen de datos (data source) debe usar el informe?`,options:{type:`single`,answers:{A:`Microsoft Azure SQL Database`,B:`una base de datos de Microsoft SQL Server`,C:`una base de datos de Microsoft SQL Server Analysis Services (SSAS)`,D:`Microsoft Excel`}},answer:`C`,alert:`Power BI Report Server admite varios orígenes (SQL Server, Azure SQL, Excel, etc.); la pregunta es ambigua y se mantiene SSAS (conexión dinámica (live connection)) como respuesta esperada.`,explanation:`Power BI Report Server es una solución local. Una conexión a SQL Server Analysis Services (tabular o multidimensional) se admite como conexión dinámica (live connection), por lo que el informe consulta directamente el modelo local sin datos importados ni un plan de actualización (refresh) que mantener.

Esta es la respuesta esperada para el escenario: mantiene los datos en el modelo empresarial local y siempre devuelve datos actuales.`,incorrects_explanation:`• A: Azure SQL Database es un origen en la nube; no encaja en un diseño de informes local tan bien como SSAS.
• B: Se puede usar SQL Server (importación o DirectQuery), pero la respuesta esperada es el modelo analítico al que se accede mediante una conexión dinámica (live connection).
• D: Un archivo de Excel es un origen menos robusto y requiere una actualización programada (scheduled refresh) en el servidor de informes.`,referencies:`Microsoft Learn – Power BI report data sources in Power BI Report Server (https://learn.microsoft.com/en-us/power-bi/report-server/data-sources)
Microsoft Learn – Create a Power BI report for Power BI Report Server (https://learn.microsoft.com/en-us/power-bi/report-server/quickstart-create-powerbi-report)`},303:{question:`Tiene una aplicación de Power BI (Power BI app) denominada App1. La privacidad del área de trabajo (workspace) de App1 está establecida en Private. Un usuario denominado User1 informa de que App1 no aparece en el AppSource My organization. App1 aparece en el AppSource My organization para su cuenta.

Debe asegurarse de que User1 vea App1 desde el AppSource My organization. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Desde el área de trabajo (workspace) de la aplicación (app), hacer clic en Update app, configurar las opciones de Content y, a continuación, hacer clic en Update app.`,B:`Desde la configuración del área de trabajo (workspace) de la aplicación (app), agregar un miembro.`,C:`Desde el área de trabajo (workspace) de la aplicación (app), hacer clic en Update app, configurar la opción Access y, a continuación, hacer clic en Update app.`,D:`Desde el área de trabajo (workspace) de la aplicación (app), compartir el panel (dashboard).`}},answer:`C`,alert:``,explanation:`Quién puede ver e instalar una aplicación (app) se define en la configuración Access (Audience/Permissions) de la aplicación. Actualizar la aplicación y agregar a User1 (o un grupo que contenga a User1, o toda la organización) a la lista de acceso hace que App1 esté disponible para User1 en el catálogo de aplicaciones.`,incorrects_explanation:`• A: Las opciones de Content controlan qué informes y paneles (dashboards) se incluyen en la aplicación (app), no quién puede acceder a ella.
• B: Agregar a User1 como miembro del área de trabajo (workspace) concede acceso al contenido del área de trabajo, lo que supone más permisos de los necesarios y no es la forma en que se concede el acceso a la aplicación.
• D: Compartir un solo panel (dashboard) no concede acceso a la aplicación.`,referencies:`Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps)`},304:{question:`Planea insertar varias visualizaciones en un sitio web público. Su infraestructura de Power BI contiene las visualizaciones configuradas como se muestra en la siguiente tabla.

image/PL-300/PL-300-options-304.png

¿Qué dos visualizaciones puede insertar en el sitio web? Cada respuesta correcta presenta una solución completa.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Visual1`,B:`Visual2`,C:`Visual3`,D:`Visual4`,E:`Visual5`}},answer:[`B`,`D`],alert:``,explanation:`Publish to web (inserción pública) tiene varias limitaciones: no se admite para informes que usan seguridad de nivel de fila (row-level security), informes que usan una conexión dinámica (live connection) a Analysis Services local ni informes compartidos con usted que no puede editar.

Visual2 usa un conjunto de datos (dataset) almacenado en OneDrive for Business y Visual4 es un objeto visual (visual) personalizado; ambos son compatibles con Publish to web, por lo que se pueden insertar.`,incorrects_explanation:`• A: Visual1 usa RLS; Publish to web no se admite para informes con RLS.
• C: Visual3 está en un informe compartido con usted; necesita permisos de edición en un informe para usar Publish to web.
• E: Visual5 usa una conexión dinámica (live connection) a SSAS local, que Publish to web no admite.`,referencies:`Microsoft Learn – Publish to web from Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-publish-to-web)`},305:{question:`Tiene un panel de Power BI (Power BI dashboard) que muestra distintas visualizaciones de las ventas de la empresa. Habilita Q&A en el panel. Debe proporcionar a los usuarios preguntas de ejemplo que puedan hacer al usar Q&A.

¿Qué configuración debe modificar desde Power BI Settings?`,options:{type:`single`,answers:{A:`Subscriptions`,B:`Dashboards`,C:`Datasets`,D:`Workbooks`}},answer:`C`,alert:`En la interfaz actual, los "datasets" se denominan "semantic models", y las preguntas sugeridas también se pueden configurar desde Q&A setup en Power BI Desktop.`,explanation:`Q&A trabaja sobre el conjunto de datos (dataset) (modelo semántico (semantic model)) subyacente. Las preguntas destacadas que se sugieren a los usuarios se configuran en los ajustes del conjunto de datos (Settings > Datasets/Semantic models > Featured Q&A questions).`,incorrects_explanation:`• A: Subscriptions administra la entrega programada de correo electrónico.
• B: La configuración de Dashboards controla el propio panel (dashboard) (p. ej., la habilitación de Q&A o el flujo de iconos (tiles)), pero no las preguntas sugeridas.
• D: La configuración de Workbooks se aplica a los libros de Excel, no a Q&A.`,referencies:`Microsoft Learn – Intro to Q&A tooling to train Power BI Q&A (https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-tooling-intro)`},306:{question:`Tiene un área de trabajo (workspace) de la aplicación (app) denominada Retail Analysis en el servicio Power BI. Debe administrar los miembros que tienen acceso al área de trabajo de la aplicación.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Desde Power BI Admin portal, hacer clic en Usage metrics.`,B:`Desde Office 365 Admin center, hacer clic en Users.`,C:`Desde Office 365 Admin center, hacer clic en Groups.`,D:`Desde Power BI Admin portal, hacer clic en Tenant settings.`}},answer:`C`,alert:`La respuesta corresponde a las áreas de trabajo (workspaces) clásicas basadas en grupos de Office 365; en las áreas de trabajo actuales, el acceso se administra desde "Manage access" en la propia área de trabajo.`,explanation:`Las áreas de trabajo (workspaces) de la aplicación (app) clásicas estaban respaldadas por un grupo de Office 365 (Microsoft 365), por lo que la pertenencia se administraba editando los miembros del grupo en Office 365 Admin center (Groups).

En las áreas de trabajo actuales (nuevas), el acceso se administra directamente desde el panel Manage access del área de trabajo, donde puede agregar usuarios o grupos a los roles.`,incorrects_explanation:`• A: Usage metrics muestra estadísticas de adopción; no administra el acceso.
• B: Users administra cuentas individuales y licencias, no la pertenencia al área de trabajo (workspace).
• D: Tenant settings configura características de todo el inquilino (tenant), no los miembros de un área de trabajo.`,referencies:`Microsoft Learn – Give users access to workspaces (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-give-access-new-workspaces)`},307:{question:`Planea usar Power BI Desktop optimizado para Power BI Report Server para crear un informe. El informe se publicará en Power BI Report Server. Debe asegurarse de que los usuarios puedan consumir todas las visualizaciones del informe.

¿Qué dos tipos de visualizaciones debe excluir del informe? Cada respuesta correcta presenta parte de la solución.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Gráficos de embudo (funnel charts)`,B:`Objetos visuales (visuals) personalizados`,C:`Mapas de burbujas`,D:`Rutas de navegación`,E:`Objetos visuales (visuals) de R`}},answer:[`D`,`E`],alert:`Pregunta antigua y ambigua: la compatibilidad con objetos visuales (visuals) en Power BI Report Server ha cambiado entre versiones y la documentación actual no menciona las "rutas de navegación". Se mantienen D y E como respuesta esperada.`,explanation:`Power BI Report Server solo admite un subconjunto de los objetos visuales (visuals) disponibles en el servicio Power BI. Históricamente, los objetos visuales de R no se han admitido en los informes publicados en Power BI Report Server, por lo que se deben excluir.

La respuesta esperada también excluye las rutas de navegación, un elemento de navegación que no está disponible en los informes de Power BI Report Server. Los gráficos de embudo (funnel charts), los mapas de burbujas (con acceso a Internet a Bing Maps) y los objetos visuales personalizados importados desde archivos .pbiviz son compatibles.`,incorrects_explanation:`• A: Los gráficos de embudo (funnel charts) son un objeto visual (visual) básico estándar compatible con Power BI Report Server.
• B: Los objetos visuales personalizados (de Power BI) son compatibles con Power BI Report Server.
• C: Los mapas de burbujas se admiten cuando el servidor puede acceder a Bing Maps.`,referencies:`Microsoft Learn – Compare Power BI Report Server and the Power BI service (https://learn.microsoft.com/en-us/power-bi/report-server/compare-report-server-service)`},308:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Tiene un libro de Microsoft Excel guardado en Microsoft SharePoint Online. El libro contiene varias hojas de Power View. Debe volver a crear las hojas de Power View como informes en el servicio Power BI.

Solución: Copiar el libro en Microsoft OneDrive for Business. Desde Excel, hacer clic en Publish to Power BI y, a continuación, hacer clic en Upload.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Publish to Power BI > Upload conserva el libro como un elemento de Excel que se ve en Excel para la web dentro de Power BI; las hojas de Power View no se convierten en informes de Power BI.

Para volver a crear las hojas de Power View como informes de Power BI, importe el libro (p. ej., File > Import > Power Query, Power Pivot, Power View en Power BI Desktop, o impórtelo en el servicio), lo que convierte el modelo de datos y las hojas de Power View en un informe de Power BI.`,incorrects_explanation:`• A: La carga solo muestra el libro original; no crea informes nativos de Power BI.`,referencies:`Microsoft Learn – Import Excel workbooks into Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-import-excel-workbooks)`},309:{question:`Tiene un modelo de Power BI que contiene una tabla denominada Sales. Sales tiene las tres medidas (measures) siguientes:

• Una medida denominada Total Sales Last Year que muestra las ventas del año natural anterior. El valor actual es de 32.89 millones.
• Una medida denominada Total Sales This Year que muestra las ventas del año natural actual. El valor actual es de 11.69 millones.
• Una medida denominada Total Sales Difference que usa una fórmula DAX de [Sales Last Year] - [Sales This Year].

Debe crear la siguiente visualización.

image/PL-300/PL-300-options-309-1.png

¿Cómo debe configurar la visualización? Para responder, arrastre las medidas adecuadas a los campos correctos. Cada valor puede usarse una vez, más de una vez o ninguna. Es posible que deba arrastrar la barra de división entre paneles o desplazarse para ver el contenido.

NOTA: Cada selección correcta vale un punto.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-309-2.png`,answers:{1:`Total Sales Difference`,2:`Total Sales Last Year`,3:`Total Sales This Year`}},answer:{Value:`3`,"Maximum value":`2`,"Target value":`2`},alert:`La ilustración no permite saber con certeza si hay una línea de destino; se mantiene Total Sales Last Year como valor máximo y como destino, que es la respuesta esperada.`,explanation:`El medidor (gauge) muestra 11.69M como valor relleno, que es Total Sales This Year, por lo que va en Value.

El arco termina en 32.89M (Total Sales Last Year), por lo que esta medida (measure) es Maximum value. El marcador del final del arco es la línea de destino, también en 32.89M, por lo que Total Sales Last Year también es Target value.

Total Sales Difference no se usa.`,incorrects_explanation:``,referencies:`Microsoft Learn – Radial gauge charts in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-radial-gauge-charts)`},310:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Tiene un modelo de Power BI que contiene dos tablas denominadas Sales y Date. Sales contiene cuatro columnas denominadas TotalCost, DueDate, ShipDate y OrderDate. Date contiene una columna denominada Date. Las tablas tienen las siguientes relaciones:

• Sales[DueDate] y Date[Date]
• Sales[ShipDate] y Date[Date]
• Sales[OrderDate] y Date[Date]

La relación activa está en Sales[DueDate]. Debe crear medidas (measures) para contar el número de pedidos por ShipDate y los pedidos por OrderDate. Debe cumplir el objetivo sin duplicar datos ni cargar datos adicionales.

Solución: Crea medidas que usan las funciones DAX CALCULATE, COUNT y USERELATIONSHIP.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`USERELATIONSHIP activa una relación inactiva (inactive relationship) mientras dura un CALCULATE, por lo que cada medida (measure) cuenta los pedidos con la columna de fecha deseada sin duplicar la tabla Date:

Orders by Ship Date =
CALCULATE (
    COUNT ( Sales[ShipDate] ),
    USERELATIONSHIP ( Sales[ShipDate], 'Date'[Date] )
)
Orders by Order Date =
CALCULATE (
    COUNT ( Sales[OrderDate] ),
    USERELATIONSHIP ( Sales[OrderDate], 'Date'[Date] )
)`,incorrects_explanation:`• B: CALCULATE + USERELATIONSHIP es el patrón estándar para usar relaciones inactivas (inactive relationships), por lo que la solución sí cumple el objetivo.`,referencies:`Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/en-us/dax/userelationship-function-dax)
Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive)`},311:{question:`Planea desarrollar un informe de Power BI que tenga un gráfico de barras (bar chart) para mostrar el número de clientes por ubicación. Tiene una tabla denominada Customer que tiene las siguientes columnas:

• Customer ID
• CustomerName
• Address
• City
• ProvState
• Country

Debe permitir a los usuarios explorar en profundidad (drill down) por ubicación. El informe mostrará el número de clientes por Country y permitirá explorar en profundidad hasta ProvState y, después, hasta City.

¿Cómo debe configurar la exploración en profundidad en el gráfico de barras?`,options:{type:`single`,answers:{A:`En el campo Value, agregar Country. En el campo Legend, agregar ProvState en la parte superior, seguido de City.`,B:`En el campo Legend, agregar Country. En el campo Axis, agregar ProvState en la parte superior, seguido de City.`,C:`En el campo Axis, agregar Country en la parte superior, seguido de ProvState y, después, de City.`,D:`En el campo Value, agregar Country en la parte superior, seguido de ProvState y, después, de City.`}},answer:`C`,alert:``,explanation:`La exploración en profundidad (drill-down) en un gráfico de barras (bar chart) funciona en el eje de categorías. Agregar Country, ProvState y City (en ese orden) al área Axis (Y-axis) crea la jerarquía (hierarchy) Country > ProvState > City. El área Value contiene el recuento de clientes (p. ej., el recuento de Customer ID).`,incorrects_explanation:`• A: El área Value es para valores numéricos, y Legend no crea la ruta de exploración en profundidad (drill-down).
• B: Country en Legend divide las barras por color; no se convierte en el nivel superior de la jerarquía (hierarchy) de exploración en profundidad.
• D: Los campos de ubicación categóricos no pueden formar una jerarquía en el área Value.`,referencies:`Microsoft Learn – Drill mode in a visual in Power BI (https://learn.microsoft.com/en-us/power-bi/consumer/end-user-drill)`},312:{question:`Mantiene un área de trabajo de Power BI (Power BI workspace) que contiene un panel (dashboard) de calidad de proveedores. El panel contiene 10 objetos visuales (visuals) de tarjeta (card), dos objetos visuales de mapa y cinco objetos visuales de gráfico de barras (bar chart). El diseño móvil (mobile layout) del panel se muestra en la ilustración.

image/PL-300/PL-300-options-312.png

Debe modificar el diseño móvil del panel para cumplir los siguientes requisitos:

• Mostrar solo objetos visuales de un solo valor.
• Minimizar el desplazamiento.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Quitar los objetos visuales (visuals) de tarjeta (card). Aumentar el tamaño de los objetos visuales de mapa y de gráfico de barras (bar chart).`,B:`Reducir el tamaño de los objetos visuales (visuals) de mapa y de gráfico de barras (bar chart). Mover todos los objetos visuales de tarjeta (card) a la parte superior del diseño.`,C:`Mover los objetos visuales (visuals) de gráfico de barras (bar chart) a la parte superior del diseño. Quitar los objetos visuales de mapa. Reducir el tamaño de los objetos visuales de tarjeta (card).`,D:`Reducir el tamaño de los objetos visuales (visuals) de tarjeta (card). Quitar los objetos visuales de mapa y de gráfico de barras (bar chart).`}},answer:`D`,alert:``,explanation:`Las tarjetas (cards) son los objetos visuales (visuals) de un solo valor, por lo que los iconos (tiles) de mapa y de gráfico de barras (bar chart) se deben quitar (desanclar) del diseño móvil (mobile layout). Reducir el tamaño de los 10 iconos de tarjeta permite que quepan más en la pantalla y minimiza el desplazamiento.`,incorrects_explanation:`• A: Quita los objetos visuales (visuals) de un solo valor y conserva los de varios valores.
• B: Conserva los objetos visuales de mapa y de gráfico de barras (bar chart).
• C: Conserva los objetos visuales de gráfico de barras.`,referencies:`Microsoft Learn – Create a phone view of a dashboard in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/service-create-dashboard-mobile-phone-view)`},313:{question:`Tiene un informe de Power BI. El informe contiene un objeto visual (visual) que muestra las ventas brutas por fecha. El objeto visual tiene habilitada la detección de anomalías. No se detecta ninguna anomalía.

Debe aumentar la probabilidad de que la detección de anomalías identifique anomalías en el informe. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Agregar un campo de datos al área de campos Secondary values.`,B:`Aumentar el valor de Sensitivity.`,C:`Aumentar el valor de Expected range transparency.`,D:`Agregar un campo de datos al área de campos Legend.`}},answer:`B`,alert:``,explanation:`La opción Sensitivity controla lo ajustado que es el intervalo esperado. Aumentar la sensibilidad estrecha el intervalo, por lo que se marcan como anomalías desviaciones más pequeñas.`,incorrects_explanation:`• A: La detección de anomalías no se admite cuando el gráfico de líneas (line chart) tiene valores secundarios; no aumenta la detección.
• C: Expected range transparency es solo una opción de formato de la banda sombreada.
• D: La detección de anomalías no se admite cuando hay un campo en el área Legend.`,referencies:`Microsoft Learn – Anomaly detection (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-anomaly-detection)`},314:{question:`Tiene un informe de Power BI que contiene tres páginas denominadas Page1, Page2 y Page3. Todas las páginas tienen las mismas segmentaciones de datos (slicers). Debe asegurarse de que todos los filtros aplicados a Page1 se apliquen solo a Page1 y Page3.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Sincronizar las segmentaciones de datos (slicers) en Page1 y Page3.`,B:`En cada página, modificar las interacciones de la segmentación de datos (slicer).`,C:`Habilitar la visibilidad de las segmentaciones de datos (slicers) en Page1 y Page3. Deshabilitar la visibilidad de la segmentación de datos en Page2.`}},answer:`A`,alert:``,explanation:`El panel Sync slicers permite elegir, por página, si se sincroniza la selección de una segmentación de datos (slicer). Seleccionar Sync solo para Page1 y Page3 aplica las selecciones de Page1 a Page3, mientras que Page2 permanece independiente.`,incorrects_explanation:`• B: Edit interactions controla cómo se filtran entre sí los objetos visuales (visuals) de la misma página, no entre páginas.
• C: La visibilidad solo muestra u oculta la segmentación de datos (slicer); una segmentación sincronizada oculta sigue filtrando, y una visible sin sincronizar no lo hace.`,referencies:`Microsoft Learn – Slicers in Power BI – Sync and use slicers on other pages (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-slicers#sync-and-use-slicers-on-other-pages)`},315:{question:`Tiene un área de trabajo de Power BI (Power BI workspace) denominada Inventory que contiene un conjunto de datos (dataset), un informe y un panel (dashboard). Debe agregar un icono (tile) adicional al panel. El icono debe mostrar el inventario por ubicación. Esta información NO se visualiza en el informe. La solución debe minimizar el impacto en el informe.

¿Qué dos acciones debe realizar? Cada respuesta correcta presenta parte de la solución.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Usar Quick insights en el panel (dashboard).`,B:`Ocultar la página del informe.`,C:`Hacer una pregunta mediante Q&A.`,D:`Agregar el objeto visual (visual) al informe.`,E:`Anclar el objeto visual (visual) al panel (dashboard).`}},answer:[`C`,`E`],alert:``,explanation:`Q&A en el panel (dashboard) crea un objeto visual (visual) directamente a partir del conjunto de datos (dataset) (p. ej., "inventory by location") sin modificar el informe. A continuación, el objeto visual resultante se ancla al panel como un nuevo icono (tile).`,incorrects_explanation:`• A: Quick insights genera información automática; no crea un objeto visual (visual) específico solicitado.
• B: Ocultar una página del informe no agrega un icono (tile).
• D: Agregar el objeto visual al informe cambia el informe, lo que la solución debe evitar.`,referencies:`Microsoft Learn – Create a visual with Q&A and pin it to a dashboard (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-visualization-introduction-to-q-and-a)`},316:{question:`Para el departamento de ventas de su empresa, publica un informe de Power BI que importa datos de un archivo de Microsoft Excel ubicado en una carpeta de Microsoft SharePoint. El modelo de datos contiene varias medidas (measures).

Debe crear un informe de Power BI a partir de los datos existentes. La solución debe minimizar el esfuerzo de desarrollo.

¿Qué tipo de origen de datos (data source) debe usar?`,options:{type:`single`,answers:{A:`una carpeta de SharePoint`,B:`Flujos de datos de Power BI (Power BI dataflows)`,C:`un libro de Excel`,D:`Conjunto de datos de Power BI (Power BI dataset)`}},answer:`D`,alert:``,explanation:`La publicación del informe original creó un conjunto de datos (dataset) (modelo semántico (semantic model)) en el servicio que contiene los datos, las relaciones y las medidas (measures). Conectar un nuevo informe a ese conjunto de datos de Power BI lo reutiliza todo, por lo que no es necesario volver a crear ningún modelo.`,incorrects_explanation:`• A: Conectarse a la carpeta de SharePoint requiere volver a crear el modelo y las medidas (measures).
• B: Los flujos de datos (dataflows) solo reutilizan la preparación de los datos; el modelo y las medidas se tendrían que volver a crear igualmente.
• C: Conectarse de nuevo al libro de Excel requiere volver a crear el modelo y las medidas.`,referencies:`Microsoft Learn – Connect to semantic models in the Power BI service from Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-report-lifecycle-datasets)`},317:{question:`Importa dos tablas de Microsoft Excel denominadas Customer y Address en Power Query. Customer contiene las siguientes columnas:

• Customer ID
• Customer Name
• Phone
• Email Address
• Address ID

Address contiene las siguientes columnas:

• Address ID
• Address Line 1
• Address Line 2
• City
• State/Region
• Country
• Postal Code

Cada Customer ID representa un cliente único en la tabla Customer. Cada Address ID representa una dirección única en la tabla Address.

Debe crear una consulta que tenga una fila por cliente. Cada fila debe contener City, State/Region y Country de cada cliente.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Anexar (append) las tablas Customer y Address.`,B:`Transponer (transpose) las tablas Customer y Address.`,C:`Agrupar las tablas Customer y Address por la columna Address ID.`,D:`Combinar (merge) las tablas Customer y Address.`}},answer:`D`,alert:``,explanation:`Merge queries realiza una combinación (join). Combinar (merge) Customer (combinación left outer) con Address por Address ID y expandir City, State/Region y Country agrega las columnas de dirección a cada fila de cliente y mantiene una fila por cliente.`,incorrects_explanation:`• A: Anexar (append) apila filas de tablas con una estructura similar; no agrega columnas.
• B: Transponer (transpose) intercambia las filas y las columnas de una sola tabla.
• C: Group by agrega filas; no incorpora las columnas de dirección a las filas de clientes.`,referencies:`Microsoft Learn – Merge queries overview (https://learn.microsoft.com/en-us/power-query/merge-queries-overview)`},318:{question:`Tiene una carpeta que contiene 100 archivos CSV. Debe hacer que los metadatos de los archivos estén disponibles como un único conjunto de datos (dataset) mediante Power BI. La solución NO debe almacenar los datos de los archivos CSV.

¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.

NOTA: Hay más de un orden correcto de las opciones de respuesta. Recibirá la puntuación por cualquiera de los órdenes correctos que seleccione.

(La imagen del área de respuesta no se pudo extraer del PDF de origen.)`,options:{type:`sortable`,answers:{1:`Desde Power BI Desktop, seleccionar Get Data y, a continuación, seleccionar Folder.`,2:`Desde Power Query Editor, expandir la columna Attributes.`,3:`Desde Power Query Editor, quitar la columna Content.`}},answer:[`1`,`3`,`2`],alert:``,explanation:`El conector Folder devuelve una fila por archivo con sus metadatos (Name, Extension, Date accessed/modified/created, Folder Path), una columna Content con el binario del archivo y una columna de registros Attributes.

• Conéctese con Get Data > Folder (no combine los archivos).
• Quite la columna Content para que no se carguen los datos de los archivos.
• Expanda la columna Attributes para exponer metadatos adicionales, como Size.

Quitar Content y expandir Attributes puede hacerse en cualquier orden, por lo que se acepta más de un orden.`,incorrects_explanation:``,referencies:`Microsoft Learn – Folder connector (https://learn.microsoft.com/en-us/power-query/connectors/folder)
Microsoft Learn – Work with a List, Record, or Table structured column (https://learn.microsoft.com/en-us/power-query/work-with-structured-column)`},319:{question:`Está creando un modelo y un informe de Power BI. Tiene una única tabla en un modelo de datos denominada Product. Product contiene los siguientes campos:

• ID
• Name
• Color
• Category
• Total Sales

Debe crear una tabla calculada (calculated table) que muestre solo los ocho productos principales según el valor más alto de Total Sales.

¿Cómo debe completar la expresión DAX? Para responder, arrastre los valores adecuados a los destinos correctos. Cada valor puede usarse una vez, más de una vez o ninguna. Es posible que deba arrastrar la barra divisoria entre paneles o desplazarse para ver el contenido.

Top 8 Products =
[Target 1] ( 8, 'Product', 'Product'[Total Sales], [Target 2] )

(La imagen del área de respuesta no se pudo extraer del PDF de origen.)`,options:{type:`draggable`,answers:{1:`DESC`,2:`TOPN`}},answer:{"Target 1":`2`,"Target 2":`1`},alert:``,explanation:`TOPN devuelve las N primeras filas de una tabla ordenada por una expresión. DESC devuelve las filas con los valores más altos:

Top 8 Products =
TOPN ( 8, 'Product', 'Product'[Total Sales], DESC )

ASC devolvería los ocho productos con las ventas más bajas. Tenga en cuenta que TOPN puede devolver más de ocho filas si hay empates en la octava posición.`,incorrects_explanation:``,referencies:`Microsoft Learn – TOPN function (DAX) (https://learn.microsoft.com/en-us/dax/topn-function-dax)`},320:{question:`Tiene un informe de Power BI para el departamento de marketing. El informe trata sobre el tráfico web a un blog y contiene datos de las siguientes tablas.

image/PL-300/PL-300-options-320-1.png

Hay una relación de uno a varios (one-to-many) de Posts a Traffic que usa las columnas URL y URL Visited. El informe contiene los objetos visuales (visuals) que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-320-2.png

El conjunto de datos (dataset) tarda mucho en actualizarse. Debe modificar las consultas Posts y Traffic para reducir los tiempos de carga.

¿Qué dos acciones reducirán los tiempos de carga? Cada respuesta correcta presenta parte de la solución. NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Quitar las filas de Traffic en las que Traffic[Referring URL] no empiece por "/".`,B:`Quitar las filas de Posts en las que Posts[Publish Date] esté dentro de los últimos siete días.`,C:`Quitar Traffic[IP Address], Traffic[Browser Agent] y Traffic[Referring URL].`,D:`Quitar Posts[Full Text] y Posts[Summary].`,E:`Quitar las filas de Traffic en las que Traffic[URL Visited] no contenga "blog".`}},answer:[`D`,`E`],alert:``,explanation:`El tiempo de carga se reduce al importar menos datos: menos columnas y menos filas, siempre que ningún objeto visual (visual) se vea afectado.

D: Ningún objeto visual usa Posts[Full Text] ni Posts[Summary], que son columnas de texto largo, por lo que quitarlas reduce notablemente los datos cargados.

E: Todos los objetos visuales basados en Traffic filtran por Traffic[URL Visited] que contiene "blog" o relacionan Traffic con Posts (direcciones URL de entradas del blog). Las filas de Traffic de páginas del sitio web que no son del blog nunca se usan, por lo que filtrarlas reduce la tabla más grande sin cambiar ningún objeto visual.`,incorrects_explanation:`• A: El objeto visual (visual) "Top 10 external referrals" necesita las filas cuyo Referring URL NO empieza por "/"; quitar esas filas vaciaría ese objeto visual.
• B: El objeto visual "Top 10 blog posts from the last seven days" necesita las entradas publicadas recientemente; quitarlas cambia el informe.
• C: El objeto visual "Top 10 external referrals" usa Traffic[Referring URL], por lo que no se puede quitar.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},321:{question:`Tiene un informe de Power BI para el departamento de compras. El informe contiene datos de las siguientes tablas.

image/PL-300/PL-300-options-321-1.png

Hay una relación de uno a varios (one-to-many) de Suppliers a LineItems que usa las columnas ID y Supplier ID. El informe contiene los objetos visuales (visuals) que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-321-2.png

Debe minimizar el tamaño del conjunto de datos (dataset) sin afectar a los objetos visuales. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Quitar las filas de LineItems en las que LineItems[Invoice Date] sea anterior al principio del mes pasado.`,B:`Combinar (merge) Suppliers y LineItems.`,C:`Agrupar LineItems por LineItems[Invoice ID] y LineItems[Invoice Date] con una suma de LineItems[Price].`,D:`Quitar la columna LineItems[Description].`}},answer:`D`,alert:``,explanation:`Los objetos visuales (visuals) usan Suppliers[ID], Suppliers[Name], Suppliers[Country], LineItems[Invoice ID], LineItems[Price] y LineItems[Invoice Date] (como filtro). LineItems[Description] no se usa en ningún sitio.

Description es una columna de texto de alta cardinalidad en una tabla de unos 1000 millones de filas, por lo que quitarla reduce significativamente el tamaño del modelo sin afectar a ningún objeto visual.`,incorrects_explanation:`• A: Los objetos visuales (visuals) de uso de proveedores y de gasto por país no tienen filtro de fecha y necesitan todas las filas históricas.
• B: La combinación repite los atributos del proveedor en cada línea de factura (desnormalización), lo que normalmente aumenta el tamaño de una tabla de 1000 millones de filas.
• C: Agrupar solo por Invoice ID e Invoice Date elimina LineItems[Supplier ID], lo que rompe la relación con Suppliers y los objetos visuales de proveedores.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},322:{question:`Tiene una hoja de cálculo de Microsoft Excel denominada Excel1 que contiene resultados de encuestas.

Tiene un panel de Power BI (Power BI dashboard) denominado DashboardA que tiene Q&A habilitado.

Debe asegurarse de que los usuarios que pueden acceder a DashboardA puedan hacer preguntas basadas en el contenido de Excel1 y anclar a DashboardA objetos visuales (visuals) basados en sus consultas. La solución debe minimizar el tiempo de desarrollo.

¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.

(La lista de acciones no estaba disponible en el documento de origen.)`,options:{type:`sortable`,answers:{1:`Desde Excel, dar formato de tabla a los datos de Excel1.`,2:`Desde powerbi.com, agregar a DashboardA un icono (tile) para el conjunto de datos (dataset) Excel1.`,3:`Desde powerbi.com, importar Excel1 como conjunto de datos (dataset).`}},answer:[`1`,`3`,`2`],alert:``,explanation:`Q&A necesita un conjunto de datos (dataset) (modelo semántico (semantic model)), no solo un libro. Dar formato de tabla de Excel al rango permite que Power BI detecte correctamente las filas y los encabezados al importar.

Importar el libro desde powerbi.com crea un conjunto de datos que Q&A puede consultar.

Q&A del panel (dashboard) solo usa los conjuntos de datos que tienen al menos un icono (tile) anclado al panel, por lo que agregar un icono basado en el conjunto de datos Excel1 hace que sus datos estén disponibles para Q&A en DashboardA.`,incorrects_explanation:``,referencies:`Microsoft Learn – Get data from Excel workbook files (https://learn.microsoft.com/en-us/power-bi/connect-data/service-excel-workbook-files)
Microsoft Learn – Q&A for Power BI business users (https://learn.microsoft.com/en-us/power-bi/consumer/end-user-q-and-a)`},323:{question:`Tiene una consulta de Power BI denominada Sales que importa las columnas que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-323.png

Los usuarios solo usan la parte de fecha del campo Sales[Sale_Date]. En el análisis solo se usan las filas con un valor de Status de Finished.

Debe reducir los tiempos de carga de la consulta sin afectar al análisis.

¿Qué dos acciones logran este objetivo? Cada respuesta correcta presenta una solución completa. NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Quitar las filas en las que Sales[Status] tenga el valor Canceled.`,B:`Cambiar el tipo de datos de Sales[Delivery_Time] a Integer.`,C:`Quitar Sales[Canceled_Date].`,D:`Dividir Sales[Sale_Date] en columnas independientes de fecha y hora.`,E:`Quitar Sales[Sale_Date].`}},answer:[`A`,`C`],alert:`El original indicaba A y D. Dividir Sale_Date en fecha y hora no reduce por sí solo los datos cargados (agrega una columna y un paso), mientras que quitar Canceled_Date (una columna que solo tiene valores para las ventas canceladas, que no se analizan) sí lo hace; por lo tanto, la respuesta es A y C.`,explanation:`A: Solo se analizan las filas Finished y Status contiene únicamente Finished o Canceled, por lo que excluir mediante filtro las filas Canceled reduce el número de filas cargadas sin afectar al análisis.

C: Canceled_Date solo tiene valores para las ventas canceladas, que nunca se analizan. La columna no sirve para el análisis, por lo que quitarla reduce los datos cargados.

Cada acción por sí sola reduce el volumen de datos importados, por lo que cada una es una solución completa.`,incorrects_explanation:`• B: Delivery_Time contiene horas decimales (p. ej., 51.52); convertirla a Integer pierde información y no reduce la carga.
• D: Dividir la columna agrega un paso de transformación y produce dos columnas; por sí solo no reduce lo que se carga (también habría que quitar la columna de hora), por lo que no es una solución completa.
• E: La parte de fecha de Sale_Date se usa en el análisis, por lo que la columna no se puede quitar.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},324:{question:`Está creando un modelo de Power BI que contiene una tabla denominada Store. Store contiene los siguientes campos: City, State/Province y Country (entre otros).

Tiene previsto crear un objeto visual (visual) de mapa que muestre las ubicaciones de las tiendas y permita explorar en profundidad (drill down) desde Country a State/Province y a City.

¿Qué debe hacer para asegurarse de que las ubicaciones se asignen correctamente en el mapa?`,options:{type:`single`,answers:{A:`Establecer la categoría de datos (data category) de City, State/Province y Country.`,B:`Establecer Summarization de City, State/Province y Country en Don't summarize.`,C:`Cambiar el tipo de datos de City, State/Province y Country.`,D:`Crear una columna calculada (calculated column) que concatene los valores de City, State/Province y Country.`}},answer:`A`,alert:``,explanation:`Establecer la categoría de datos (data category) (City, State or Province, Country/Region) indica a Power BI cómo geocodificar cada columna, lo que elimina la ambigüedad (por ejemplo, un nombre de ciudad que existe en varios países) y sitúa correctamente las ubicaciones en el mapa.

Con cada nivel categorizado, las tres columnas pueden usarse como una jerarquía (hierarchy) Country > State/Province > City en el objeto visual (visual) de mapa para explorar en profundidad (drill down).`,incorrects_explanation:`• B: Las columnas de texto no se resumen de todos modos; el resumen no afecta a la geocodificación.
• C: Los nombres de ubicación deben seguir siendo Text; cambiar el tipo de datos no ayuda a la geocodificación.
• D: Una única columna concatenada podría mejorar la precisión de la geocodificación, pero elimina los niveles independientes necesarios para explorar en profundidad (drill down).`,referencies:`Microsoft Learn – Specify data categories in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-data-categorization)
Microsoft Learn – Tips and tricks for Power BI map visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-map-tips-and-tricks)`},325:{question:`Está creando un informe de ventas en Power BI para el territorio de ventas de la región NorthWest de su empresa. Los datos procederán de una vista de una base de datos de Microsoft SQL Server. En la siguiente tabla se muestra un ejemplo de los datos.

image/PL-300/PL-300-options-325.png

El informe facilitará el siguiente análisis:

• El recuento de pedidos y la suma de las ventas totales por Order Date
• El recuento de clientes que realizaron un pedido
• La cantidad media por pedido

Debe reducir los tiempos de actualización (refresh) de los datos y los tiempos de consulta del informe.

¿Qué dos acciones debe realizar? Cada respuesta correcta presenta parte de la solución. NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Filtrar los datos para incluir solo el territorio de ventas de la región NorthWest.`,B:`Quitar las columnas CustomerKey y ProductKey.`,C:`Quitar las columnas TaxAmt y Freight.`,D:`Establecer el tipo de datos de SalesOrderNumber en Decimal Number.`}},answer:[`A`,`C`],alert:``,explanation:`A: El informe es solo para el territorio NorthWest, por lo que filtrar las filas en el origen (el filtro se pliega a SQL Server) carga muchas menos filas y acelera la actualización (refresh) y las consultas.

C: TaxAmt y Freight no son necesarias para ninguno de los análisis requeridos (recuento de pedidos, importe de ventas, recuento de clientes, cantidad media), por lo que quitarlas reduce el tamaño del modelo.`,incorrects_explanation:`• B: CustomerKey es necesaria para contar los clientes que realizaron un pedido.
• D: SalesOrderNumber es un identificador alfanumérico (p. ej., SO43697) y no se puede convertir en un número decimal; tampoco mejoraría el rendimiento.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Query folding guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/power-query-folding)`},326:{question:`Tiene un conjunto de datos (dataset) que tiene los permisos que se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-326-1.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico. NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-326-2.png`,answers:{"Los usuarios del grupo finance pueden [opción] el conjunto de datos (dataset).":{1:`asignar etiquetas de confidencialidad (sensitivity labels) a`,2:`usar Analyze in Excel con`,3:`eliminar`},"Los usuarios del grupo corp pueden [opción] el conjunto de datos (dataset).":{1:`conceder el permiso Build para`,2:`conceder el permiso Read para`,3:`quitar una tabla de`}}},answer:{"Los usuarios del grupo finance pueden [opción] el conjunto de datos (dataset).":`2`,"Los usuarios del grupo corp pueden [opción] el conjunto de datos (dataset).":`1`},alert:`No se pudo extraer la imagen de la solución; la respuesta se basa en la explicación original. La opción "conceder el permiso Read" también sería técnicamente posible, pero lo que distingue al grupo corp (Reshare + Build) es la concesión de Build.`,explanation:`finance tiene Read y Build. El permiso Build permite a los usuarios crear contenido sobre el conjunto de datos (dataset), incluido el uso de Analyze in Excel. Eliminar el conjunto de datos o aplicar etiquetas de confidencialidad (sensitivity labels) requiere permisos Write (propietario o edición del área de trabajo (workspace)).

corp tiene Read, Reshare y Build. Reshare permite a un usuario compartir el conjunto de datos con otros y conceder, como máximo, los permisos que él mismo tiene, por lo que los usuarios de corp pueden conceder Build. Quitar una tabla del conjunto de datos requiere el permiso Write, que corp no tiene.`,incorrects_explanation:``,referencies:`Microsoft Learn – Semantic model permissions (https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-permissions)
Microsoft Learn – Build permission for shared semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-build-permissions)`},327:{question:`Está generando perfiles de datos mediante Power Query Editor. Tiene una tabla que contiene una columna llamada column1. Column statistics y Value distribution para column1 se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-327-1.png

Use los menús desplegables para completar cada afirmación:`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Hay [opción] solo una vez.":{1:`20 valores que aparecen`,2:`365 valores que aparecen`,3:`277,329 valores que aparecen`,4:`un valor que aparece`},"La especie Pear, Flowering se encuentra con más frecuencia en column1 que la especie [opción].":{1:`Ash, Green`,2:`Crabapple, Flowering`,3:`Elm, American`,4:`Spruce, Blue`}},answer_image:`image/PL-300/PL-300-options-327-2.png`},answer:{"Hay [opción] solo una vez.":`1`,"La especie Pear, Flowering se encuentra con más frecuencia en column1 que la especie [opción].":`3`},alert:``,explanation:`En Column statistics, Unique es el número de valores que aparecen exactamente una vez (20), mientras que Distinct es el número de valores diferentes (365) y Count es el número total de filas (277,329).

En Value distribution, la longitud de la barra es la frecuencia. La barra Pear, Flowering es más larga que Elm, American, pero más corta que Ash, Green, Crabapple, Flowering y Spruce, Blue.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},328:{question:`Tiene un libro de Microsoft Excel que contiene dos hojas denominadas Sheet1 y Sheet2. Sheet1 contiene la siguiente tabla denominada Table1.

image/PL-300/PL-300-options-328-1.png

Sheet2 contiene la siguiente tabla denominada Table2.

image/PL-300/PL-300-options-328-2.png

Debe usar Power Query Editor para reunir los productos de Table1 y Table2 en la siguiente tabla, que tiene una columna sin valores duplicados.

image/PL-300/PL-300-options-328-3.png

¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-328-4.png`,answers:{1:`Desde Power BI Desktop, importar los datos de Excel y seleccionar Table1 y Table2.`,2:`Desde Power Query Editor, seleccionar Table1 y, a continuación, seleccionar Remove duplicates.`,3:`Desde Power Query Editor, combinar (merge) Table1 y Table2.`,4:`Desde Power Query Editor, quitar los errores de la tabla.`,5:`Desde Power Query Editor, anexar (append) Table2 a Table1.`}},answer:[`1`,`5`,`2`],alert:``,explanation:`Primero, importe ambas tablas del libro. Append (no Merge) apila las filas de Table2 debajo de Table1, lo que produce una única columna Products con todos los valores de ambas tablas.

Valores como abc y mno existen en ambas tablas, por lo que, finalmente, Remove duplicates en la tabla anexada deja cada producto una sola vez.`,incorrects_explanation:``,referencies:`Microsoft Learn – Append queries (https://learn.microsoft.com/en-us/power-query/append-queries)
Microsoft Learn – Working with duplicate values (https://learn.microsoft.com/en-us/power-query/working-with-duplicates)`},329:{question:`Tiene previsto crear el modelo de Power BI que se muestra en la ilustración (tablas Customer, Date, Sales y SalesAggregate).

Los datos tienen los siguientes requisitos de actualización (refresh):

• Customer debe actualizarse a diario.
• Date debe actualizarse una vez cada tres años.
• Sales debe actualizarse casi en tiempo real.
• SalesAggregate debe actualizarse una vez por semana.

Debe seleccionar los modos de almacenamiento (storage modes) de las tablas. La solución debe cumplir los requisitos de actualización y proporcionar el mejor rendimiento de las consultas. (La ilustración y la lista completa de requisitos no estaban disponibles en el documento de origen.)`,options:{type:`hotspot`,subtype:`table`,answers:{Customer:{1:`DirectQuery`,2:`Dual`,3:`Import`},Date:{1:`DirectQuery`,2:`Dual`,3:`Import`},Sales:{1:`DirectQuery`,2:`Dual`,3:`Import`},SalesAggregate:{1:`DirectQuery`,2:`Dual`,3:`Import`}}},answer:{Customer:`2`,Date:`2`,Sales:`1`,SalesAggregate:`3`},alert:``,explanation:`Sales: los datos casi en tiempo real requieren DirectQuery.

SalesAggregate: una tabla de agregación (aggregation) que se actualiza semanalmente debe ser Import para que se almacene en caché en memoria y responda rápidamente a las consultas agregadas.

Customer y Date: las tablas de dimensiones (dimension tables) relacionadas tanto con una tabla de hechos (fact table) DirectQuery como con una tabla Import deben ser Dual. Así, Power BI usa la copia en caché al consultar la tabla Import y actúa como DirectQuery al combinar con Sales, lo que evita relaciones limitadas (entre grupos de origen).`,incorrects_explanation:``,referencies:`Microsoft Learn – Manage storage mode in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode)
Microsoft Learn – User-defined aggregations (https://learn.microsoft.com/en-us/power-bi/transform-model/aggregations-advanced)`},330:{question:`Está creando un informe de Power BI que usa datos de una base de datos de Azure SQL denominada erp1. Importa las siguientes tablas.

image/PL-300/PL-300-options-330.png

Debe realizar los siguientes análisis:

• Pedidos vendidos a lo largo del tiempo que incluyan una medida (measure) del valor total de los pedidos
• Pedidos por atributos de los productos vendidos

La solución debe minimizar los tiempos de actualización al interactuar con los objetos visuales (visuals) del informe. ¿Qué debe hacer primero?`,options:{type:`single`,answers:{A:`Desde Power Query, combinar (merge) la consulta Orders y la consulta Order Line Items.`,B:`Calcular el recuento de pedidos por producto mediante una función DAX.`,C:`Crear una columna calculada (calculated column) que agregue una lista de categorías de productos a la tabla Orders mediante una función DAX.`,D:`Desde Power Query, combinar (merge) la consulta Order Line Items y la consulta Products.`}},answer:`A`,alert:`El original indicaba D (combinar (merge) Order Line Items con Products). Según las directrices del esquema en estrella (star schema), Products debe seguir siendo una dimensión, y lo que se necesita es integrar el encabezado (Orders) en la tabla de líneas para obtener una única tabla de hechos (fact table); por lo tanto, la respuesta es A.`,explanation:`Orders (encabezado) y Order Line Items (detalle) forman un par encabezado/detalle de tablas de hechos (fact tables). Las directrices del esquema en estrella (star schema) recomiendan integrar las columnas del encabezado (como la fecha del pedido) en la tabla de nivel de línea, para crear una única tabla de hechos con granularidad de línea.

La tabla de hechos resultante se relaciona directamente con las dimensiones Products y Date, por lo que tanto "pedidos a lo largo del tiempo con el valor total de los pedidos" como "pedidos por atributos de producto" se responden con filtros sencillos de un solo salto, lo que ofrece interacciones visuales más rápidas que filtrar a través de una cadena encabezado–detalle.`,incorrects_explanation:`• B: Un cálculo DAX no corrige el diseño del modelo ni proporciona el valor de los pedidos a lo largo del tiempo.
• C: Una lista de categorías almacenada en Orders no se puede usar para filtrar por atributos de producto y solo agrega tamaño.
• D: Products es una dimensión y debe seguir siendo una tabla independiente en un esquema en estrella (star schema); combinarla en la tabla de hechos (fact table) aumenta el tamaño de esta y no resuelve el problema de encabezado/detalle (Orders sigue estando en otra tabla).`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},331:{question:`Tiene un informe de Power BI hospedado en powerbi.com que muestra los gastos por departamento para los jefes de departamento. El informe contiene un gráfico de líneas (line chart) que muestra los gastos por mes.

Debe permitir que los usuarios elijan entre ver el informe como un gráfico de líneas o como un gráfico de columnas (column chart). La solución debe minimizar el esfuerzo de desarrollo y mantenimiento.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Agregar un gráfico de columnas (column chart), un marcador (bookmark) y un botón para que los usuarios elijan un objeto visual (visual).`,B:`Crear un informe para dispositivos móviles que contenga un gráfico de columnas (column chart).`,C:`Crear una página del informe independiente para que los usuarios vean el gráfico de columnas (column chart).`,D:`Permitir que los lectores del informe personalicen los objetos visuales (visuals).`}},answer:`D`,alert:``,explanation:`Personalize visuals es una configuración del informe que permite a los consumidores cambiar un objeto visual (visual) en la vista de lectura, incluido su tipo de visualización (de líneas a columnas), sin permisos de edición. Solo requiere habilitar una opción, por lo que el esfuerzo de desarrollo y mantenimiento es mínimo.`,incorrects_explanation:`• A: Funciona, pero requiere un objeto visual (visual) adicional, marcadores (bookmarks), botones y el panel de selección, lo que agrega esfuerzo de desarrollo y mantenimiento.
• B: Un diseño móvil (mobile layout) no permite a los usuarios de escritorio o web cambiar el tipo de gráfico.
• C: Una página duplicada debe mantenerse en paralelo con la página original.`,referencies:`Microsoft Learn – Let users personalize visuals in a report (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-personalize-visuals)`},332:{question:`Debe crear un informe de Power BI. La primera página del informe debe contener las dos vistas siguientes:

• Sales By Postal Code
• Sales by Month

Ambas vistas deben mostrar una segmentación de datos (slicer) para seleccionar un valor de un campo denominado Chain. La vista Sales By Postal Code debe mostrar un objeto visual (visual) de mapa como se muestra en la siguiente ilustración. (La ilustración y el resto de los requisitos no estaban disponibles en el documento de origen; los usuarios cambian entre las dos vistas en la misma página y la selección de Chain debe conservarse al cambiar.)

¿Cómo debe configurar los marcadores (bookmarks)? Para responder, seleccione las opciones adecuadas en el área de respuesta.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-332.png`,answers:{"Número mínimo de marcadores (bookmarks)":{1:`1`,2:`2`,3:`3`,4:`4`},Propiedad:{1:`Data`,2:`Display`,3:`Current page`}}},answer:{"Número mínimo de marcadores (bookmarks)":`2`,Propiedad:`2`},alert:`La respuesta original ("MAP") no coincide con el área de respuesta, que pide el número mínimo de marcadores (bookmarks) y la propiedad. La solución habitual es 2 marcadores con la propiedad Display (desactivando Data para que no se pierda la selección de la segmentación de datos (slicer) Chain). No se pudo extraer parte del texto de la pregunta, por lo que la confianza es baja.`,explanation:`Se necesita un marcador (bookmark) por vista: uno que muestre el mapa (Sales By Postal Code) y oculte el objeto visual (visual) mensual, y otro que haga lo contrario. Los botones de la página cambian entre los dos marcadores, por lo que el mínimo es 2.

Los marcadores solo deben capturar la propiedad Display (visibilidad de los objetos visuales en el panel Selection). La propiedad Data debe desactivarse para que aplicar un marcador no restablezca la selección de la segmentación de datos (slicer) Chain; Current page no es necesaria porque ambas vistas están en la misma página.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create page and bookmark navigators / bookmarks in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-bookmarks)`},333:{question:`Tiene un área de trabajo de Power BI (Power BI workspace) que contiene varios informes. Debe proporcionar a un usuario la capacidad de crear un panel (dashboard) que use los objetos visuales (visuals) de los informes.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Conceder al usuario el permiso Read para los conjuntos de datos (datasets).`,B:`Agregar al usuario como Viewer del área de trabajo (workspace).`,C:`Compartir los informes con el usuario.`,D:`Crear un rol de seguridad de nivel de fila (row-level security, RLS) y agregar al usuario al rol.`,E:`Agregar al usuario como Member del área de trabajo (workspace).`}},answer:`E`,alert:``,explanation:`Crear un panel (dashboard) y anclar objetos visuales (visuals) de los informes requiere derechos de edición sobre los informes y la capacidad de crear contenido en el área de trabajo (workspace). Los conceden los roles del área de trabajo Contributor, Member y Admin; entre las opciones, solo Member los proporciona.`,incorrects_explanation:`• A: El permiso Read sobre los conjuntos de datos (datasets) solo permite ver el contenido creado a partir de ellos.
• B: Los usuarios con el rol Viewer solo pueden ver el contenido e interactuar con él; no pueden crear paneles (dashboards) ni anclar iconos (tiles).
• C: Compartir concede acceso de lectura; los usuarios que solo tienen acceso compartido no pueden anclar objetos visuales (visuals) del informe a un panel (dashboard).
• D: RLS restringe qué filas puede ver un usuario; no concede permisos de creación de contenido.`,referencies:`Microsoft Learn – Roles in workspaces in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},334:{question:`Tiene un informe de Power BI denominado Orders que admite el siguiente análisis:

• Ventas totales a lo largo del tiempo
• El recuento de pedidos a lo largo del tiempo
• Recuentos de clientes nuevos y recurrentes

El tamaño del modelo de datos se acerca al límite de un conjunto de datos (dataset) en capacidad (capacity) compartida. La vista de modelo del conjunto de datos se muestra en la siguiente ilustración. (Solo parte de la ilustración estaba disponible en el documento de origen.)

image/PL-300/PL-300-options-334-1.png

Para cada una de las siguientes afirmaciones, seleccione Sí si la afirmación es verdadera. De lo contrario, seleccione No.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-334-2.png`,answers:{1:`Resumir Orders por las columnas CustomerID, OrderID y OrderDate reducirá el tamaño del modelo y seguirá admitiendo el análisis actual.`,2:`Quitar la columna CustomerID de Orders reducirá el tamaño del modelo y seguirá admitiendo el análisis actual.`,3:`Quitar las columnas UnitPrice y Discount de Orders reducirá el tamaño del modelo y seguirá admitiendo el análisis actual.`}},answer:{1:!0,2:!1,3:!1},alert:`No se pudo extraer por completo la ilustración del modelo; la respuesta supone que las ventas se calculan a partir de Quantity, UnitPrice y Discount.`,explanation:`Sí: Agrupar la tabla Orders de nivel de línea por CustomerID, OrderID y OrderDate (con un importe de ventas agregado) da una fila por pedido. Las ventas a lo largo del tiempo, los recuentos de pedidos y los recuentos de clientes nuevos y recurrentes se pueden seguir calculando, y el número de filas disminuye.

No: CustomerID es necesaria para relacionar los pedidos con los clientes y para contar los clientes nuevos y recurrentes.

No: UnitPrice y Discount son necesarias para calcular el importe de ventas (p. ej., Quantity × UnitPrice × (1 − Discount)), por lo que quitarlas impide el análisis de las ventas totales.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},335:{question:`Tiene una columna denominada UnitsInStock como se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-335.png

UnitsInStock tiene 75 valores no nulos, de los cuales 51 son únicos.

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico. NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Cuando se crea un objeto visual (visual) de tabla en un informe y se agrega UnitsInStock a los valores, habrá [opción] en la tabla.":{1:`0 filas`,2:`1 fila`,3:`51 filas`,4:`75 filas`},"Cambiar la opción Summarize by de la columna UnitsInStock y, a continuación, agregar la columna a un objeto visual (visual) de tabla servirá para [opción] el número de filas del objeto visual de tabla.":{1:`mantener`,2:`reducir`,3:`aumentar`}}},answer:{"Cuando se crea un objeto visual (visual) de tabla en un informe y se agrega UnitsInStock a los valores, habrá [opción] en la tabla.":`3`,"Cambiar la opción Summarize by de la columna UnitsInStock y, a continuación, agregar la columna a un objeto visual (visual) de tabla servirá para [opción] el número de filas del objeto visual de tabla.":`2`},alert:`El original indicaba 75 filas. Un objeto visual (visual) de tabla de Power BI agrupa los valores no resumidos y muestra solo los valores distintos, por lo que muestra 51 filas; la segunda respuesta (reducir) se mantiene.`,explanation:`Summarize by está establecido en None (Don't summarize). Un objeto visual (visual) de tabla agrupa por las columnas no resumidas, por lo que muestra una fila por cada valor distinto de UnitsInStock: 51 filas, no una fila por registro (75).

Si Summarize by se cambia a una agregación (aggregation) (Sum, Average, Count…), agregar solo la columna a un objeto visual de tabla devuelve un único valor agregado, por lo que el número de filas se reduce (a 1).`,incorrects_explanation:``,referencies:`Microsoft Learn – Work with aggregates (sum, average, and so on) in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/service-aggregates)`},336:{question:`Tiene previsto crear un informe que mostrará los datos de ventas del último año de varias regiones. Debe restringir el acceso a filas individuales de los datos por región mediante roles.

¿Qué cuatro acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-336.png`,answers:{1:`Publicar el informe.`,2:`Importar los datos en Power BI Desktop.`,3:`Agregar un filtro al informe.`,4:`Crear una definición de rol.`,5:`Asignar usuarios al rol.`}},answer:[`2`,`4`,`1`,`5`],alert:``,explanation:`RLS se define en Power BI Desktop: cargue los datos y, a continuación, cree roles con expresiones de filtro de tabla DAX (Manage roles). Después de publicar, la pertenencia a los roles se asigna en el servicio Power BI, en la configuración Security del modelo semántico (semantic model).

Agregar un filtro de informe no protege los datos y no forma parte de RLS.`,incorrects_explanation:``,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)`},337:{question:`Importa un conjunto de datos de Power BI (Power BI dataset) que contiene las siguientes tablas:

• Date
• Product
• Product Inventory

La tabla Product Inventory contiene 25 millones de filas. En la siguiente tabla se muestra un ejemplo de los datos.

image/PL-300/PL-300-options-337.png

La tabla Product Inventory se relaciona con la tabla Date mediante la columna DateKey. La tabla Product Inventory se relaciona con la tabla Product mediante la columna ProductKey.

Debe reducir el tamaño del modelo de datos sin perder información. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Cambiar Summarization de DateKey a Don't Summarize.`,B:`Cambiar el tipo de datos de UnitCost a Integer.`,C:`Quitar la relación entre Date y Product Inventory.`,D:`Quitar MovementDate.`}},answer:`D`,alert:``,explanation:`MovementDate contiene la misma información que DateKey, que ya relaciona cada fila con la tabla Date. Quitar la columna redundante de una tabla de 25 millones de filas reduce el tamaño del modelo sin perder información.`,incorrects_explanation:`• A: Summarization son metadatos del comportamiento predeterminado de los objetos visuales (visuals); no cambia el tamaño de almacenamiento.
• B: UnitCost tiene decimales (0.19); convertirla a Integer pierde información.
• C: Quitar la relación hace perder la capacidad de analizar el inventario por fecha y no reduce significativamente el tamaño.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},338:{question:`Tiene más de 100 conjuntos de datos (datasets) publicados. Se comprobó que diez de los conjuntos de datos cumplen los estándares de calidad corporativos.

Debe asegurarse de que los 10 conjuntos de datos comprobados aparezcan en la parte superior de la lista de conjuntos de datos publicados cada vez que los usuarios busquen conjuntos de datos existentes. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Publicar los conjuntos de datos (datasets) en una aplicación (app).`,B:`Promocionar los conjuntos de datos (datasets).`,C:`Destacar el conjunto de datos (dataset) en la página principal.`,D:`Certificar los conjuntos de datos (datasets).`}},answer:`D`,alert:``,explanation:`La certificación marca el contenido como conforme con los estándares de calidad de la organización (la realizan revisores autorizados). Los elementos certificados reciben un distintivo y aparecen primero en las experiencias de detección, como el centro de datos de OneLake y los cuadros de diálogo Get data, por delante de los elementos promocionados.`,incorrects_explanation:`• A: Publicar en una aplicación (app) distribuye el contenido, pero no cambia la clasificación de los conjuntos de datos (datasets) en la búsqueda.
• B: La promoción es una aprobación (endorsement) más ligera que puede aplicar cualquiera con acceso de escritura; se clasifica por debajo de la certificación y no expresa una comprobación respecto a los estándares corporativos.
• C: Destacar contenido en Home agrega un acceso directo (shortcut), pero no afecta al orden de los conjuntos de datos en la búsqueda.`,referencies:`Microsoft Learn – Endorsement overview (https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview)`},339:{question:`Usa Power BI Desktop para crear un modelo de datos de Power BI y un informe en blanco. Debe agregar al informe el objeto visual (visual) Word Cloud que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-339-1.png

La solución debe minimizar el esfuerzo de desarrollo. ¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-339-2.png`,answers:{1:`Desde Power BI Desktop, obtener el objeto visual (visual) Word Cloud de Microsoft AppSource.`,2:`Desde un explorador web, descargar el archivo PBIVIZ del objeto visual (visual) Word Cloud de Microsoft AppSource.`,3:`Dar formato a los colores de los datos y al título.`,4:`Rellenar los campos de obtención de detalles (drillthrough).`,5:`Rellenar los campos Category, Value y Excludes.`}},answer:[`1`,`5`,`3`],alert:``,explanation:`Word Cloud no es un objeto visual (visual) integrado. Obtenerlo directamente de AppSource dentro de Power BI Desktop (Get more visuals) es más rápido que descargar un archivo .pbiviz en un explorador e importarlo.

Después, agregue datos a sus áreas de campos (Category para las palabras, Values para el tamaño de las palabras, Excludes para las palabras que se ocultarán) y, por último, dé formato a los colores de los datos y al título. Los campos de obtención de detalles (drillthrough) no son necesarios.`,incorrects_explanation:``,referencies:`Microsoft Learn – Power BI visuals from AppSource (https://learn.microsoft.com/en-us/power-bi/developer/visuals/power-bi-custom-visuals)`},340:{question:`Está usando Power BI Desktop para conectarse a una base de datos de Azure SQL. La conexión está configurada como se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-340-1.png

image/PL-300/PL-300-options-340-2.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico. NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-340-3.png`,answers:{"El tiempo de espera predeterminado de la conexión de Power BI Desktop a la base de datos será [opción].":{1:`ilimitado`,2:`un minuto`,3:`10 minutos`},"Navigator mostrará [opción].":{1:`todas las tablas`,2:`solo las tablas que contienen datos`,3:`solo las tablas que contienen jerarquías (hierarchies)`}}},answer:{"El tiempo de espera predeterminado de la conexión de Power BI Desktop a la base de datos será [opción].":`3`,"Navigator mostrará [opción].":`1`},alert:``,explanation:`El campo Command timeout se deja vacío, por lo que el conector de SQL Server usa su tiempo de espera de comando predeterminado de 10 minutos.

No se especifica ninguna instrucción SQL, por lo que Navigator enumera todas las tablas (y vistas) de db1 a las que el usuario puede acceder, contengan datos o no. "Navigate using full hierarchy" está desactivado, por lo que los objetos no se agrupan por esquema, pero se siguen mostrando todos.`,incorrects_explanation:``,referencies:`Microsoft Learn – SQL Server database connector (https://learn.microsoft.com/en-us/power-query/connectors/sql-server)`},341:{question:`Tiene el panel (dashboard) que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-341-1.png

Debe modificar el panel para que se muestre como en la siguiente ilustración.

image/PL-300/PL-300-options-341-2.png

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Crear y aplicar un tema (theme) de panel (dashboard) personalizado.`,B:`Cambiar los colores de los objetos visuales (visuals) del informe.`,C:`Aplicar el tema (theme) de panel (dashboard) Dark.`,D:`Cargar una imagen de instantánea del panel (dashboard).`}},answer:`A`,alert:``,explanation:`El panel (dashboard) de destino tiene un fondo gris, iconos (tiles) de color gris claro y colores de datos verde azulado oscuro. Esta combinación no es uno de los temas (themes) de panel integrados, por lo que se crea un tema de panel personalizado (en el servicio o cargando un archivo de tema JSON) que establece el fondo, el fondo de los iconos y los colores de los datos.`,incorrects_explanation:`• B: Cambiar los colores en el informe no cambia el fondo del panel (dashboard) ni el fondo de los iconos (tiles) (y los iconos anclados no cambian de estilo automáticamente).
• C: El tema (theme) integrado Dark usa un fondo oscuro e iconos oscuros con su propia paleta, que no coincide con la ilustración.
• D: Una imagen de instantánea crea un icono estático; no cambia el estilo del panel.`,referencies:`Microsoft Learn – Use dashboard themes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-themes)`},342:{question:`Crea un informe de Power BI que muestra datos de temperatura de IoT transmitidos desde un frigorífico. Publica el informe en el servicio Power BI.

Debe recibir una notificación cuando la temperatura supere los cuatro grados Celsius. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Establecer una alerta en un objeto visual (visual) KPI del informe.`,B:`Anclar un objeto visual (visual) de tarjeta (card) a un panel (dashboard) y crear una suscripción (subscription).`,C:`Anclar un objeto visual (visual) de tarjeta (card) a un panel (dashboard) y establecer una alerta en el icono (tile).`,D:`Anclar una página del informe a un panel (dashboard) y establecer una alerta en la página.`}},answer:`C`,alert:``,explanation:`Las alertas controladas por datos se establecen en iconos (tiles) de panel (dashboard) de tipo tarjeta (card), KPI o medidor (gauge). Ancle a un panel una tarjeta que muestre la temperatura y, a continuación, use Manage alerts en el icono para recibir una notificación cuando el valor supere 4.`,incorrects_explanation:`• A: No se pueden establecer alertas en objetos visuales (visuals) dentro de un informe, solo en iconos (tiles) de panel (dashboard).
• B: Las suscripciones (subscriptions) envían instantáneas según una programación; no se desencadenan por umbrales de datos.
• D: No se admiten alertas en los iconos de páginas del informe dinámicas ancladas.`,referencies:`Microsoft Learn – Set data alerts in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts)`},343:{question:`¿Qué debe crear para cumplir los requisitos de informes del departamento de ventas?`,options:{type:`single`,image:`image/PL-300/PL-300-options-343.png`,answers:{A:`Una columna calculada (calculated column) que usa la siguiente fórmula: IF(ISBLANK(Sales[sales_amount]), 0, (Sales[sales_amount]))`,B:`Una medida (measure) que usa la siguiente fórmula: SUM(Sales[sales_amount])`,C:`Una medida (measure) que usa la siguiente fórmula: SUMX(FILTER('Sales', 'Sales'[sales_amount] > 0), [sales_amount])`,D:`Una columna calculada (calculated column) que usa la siguiente fórmula: ABS(Sales[sales_amount])`}},answer:`C`,alert:`Se mantiene la respuesta C, pero la explicación original (sobre una matriz (matrix) por trimestres) no se correspondía con las opciones y se ha reescrito. El escenario (caso práctico con Sales[sales_amount] y devoluciones como valores negativos) no está en el archivo del caso práctico asociado, por lo que la confianza es media.`,explanation:`En el caso práctico al que pertenece esta pregunta, la tabla Sales almacena las devoluciones como valores negativos en sales_amount, y el departamento de ventas necesita un total de ventas que las excluya.

Una medida (measure) que itera solo por las filas con un sales_amount positivo (SUMX sobre FILTER(Sales, sales_amount > 0)) devuelve el total de las ventas reales y se evalúa dinámicamente en cualquier contexto de filtro (filter context).

Total Sales =
SUMX (
    FILTER ( 'Sales', 'Sales'[sales_amount] > 0 ),
    [sales_amount]
)`,incorrects_explanation:`• A: Reemplazar los valores en blanco por 0 no excluye los valores negativos (devoluciones), y una columna calculada (calculated column) agrega almacenamiento.
• B: SUM incluye los importes negativos, por lo que las devoluciones reducirían el total.
• D: ABS convierte las devoluciones en importes positivos, de modo que las suma a las ventas en lugar de excluirlas.`,referencies:`Microsoft Learn – SUMX function (DAX) (https://learn.microsoft.com/en-us/dax/sumx-function-dax)
Microsoft Learn – FILTER function (DAX) (https://learn.microsoft.com/en-us/dax/filter-function-dax)`},344:{question:`Intenta conectar Power BI Desktop a una base de datos de Cassandra. En la lista de conectores de Get Data, descubre que no hay ningún conector específico para la base de datos de Cassandra.

Debe seleccionar un conector de datos alternativo que se conecte a la base de datos. ¿Qué tipo de conector debe elegir?`,options:{type:`single`,answers:{A:`Microsoft SQL Server database`,B:`ODBC`,C:`OData`,D:`OLE DB`}},answer:`B`,alert:``,explanation:`Cuando no hay un conector nativo, Power BI Desktop puede usar interfaces genéricas. Cassandra proporciona controladores ODBC (p. ej., de DataStax o Simba), por lo que, después de instalar el controlador, puede conectarse con el conector ODBC mediante un DSN o una cadena de conexión.`,incorrects_explanation:`• A: El conector de SQL Server solo se conecta a motores de SQL Server.
• C: OData requiere que el origen exponga una fuente OData, algo que Cassandra no hace de forma nativa.
• D: OLE DB requiere un proveedor OLE DB para el origen; los controladores de Cassandra suelen ser ODBC, que es el conector genérico esperado.`,referencies:`Microsoft Learn – Connect to data sources in Power BI Desktop by using generic interfaces (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-connect-using-generic-interfaces)`},345:{question:`Tiene un informe de Power BI que contiene cuatro páginas. Todas las páginas contienen una segmentación de datos (slicer) para un campo denominado Country.

Debe asegurarse de que, cuando un usuario seleccione un país en la página 1, la selección se conserve en la página 2 y la página 3. La solución debe evitar que la página 4 se vea afectada por las selecciones de las demás páginas.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Quitar la segmentación de datos (slicer) Country de la página 1, la página 2 y la página 3. Agregar el campo Country a los filtros de nivel de informe.`,B:`Quitar la segmentación de datos (slicer) Country de la página 1, la página 2 y la página 3. Agregar el campo Country a los filtros de nivel de página.`,C:`Sincronizar la segmentación de datos (slicer) Country en la página 1, la página 2 y la página 3.`,D:`Mover la segmentación de datos (slicer) Country de la página 2 y la página 3 a la página 1.`}},answer:`C`,alert:``,explanation:`El panel Sync slicers permite elegir en qué páginas una segmentación de datos (slicer) está visible y sincronizada. Sincronizar la segmentación de datos Country en las páginas 1, 2 y 3 conserva la selección en esas páginas, mientras que dejar la página 4 fuera del grupo de sincronización la mantiene independiente.`,incorrects_explanation:`• A: Los filtros de nivel de informe se aplican a todas las páginas, incluida la página 4.
• B: Los filtros de nivel de página se establecen de forma independiente en cada página y no propagan la selección de un usuario.
• D: Una segmentación de datos (slicer) en la página 1 solo filtra la página 1, a menos que esté sincronizada.`,referencies:`Microsoft Learn – Slicers in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-slicers)`},346:{question:`Debe crear un tema de Power BI (Power BI theme) que se usará en varios informes. El tema incluirá la personalización de marca corporativa del tamaño de fuente, el color y el formato de los gráficos de barras (bar charts).

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Crear un tema (theme) como archivo PBIVIZ e importar el tema en Power BI Desktop.`,B:`Crear un tema (theme) como archivo JSON e importar el tema en Power BI Desktop.`,C:`Desde Power BI Desktop, usar un tema (theme) de informe integrado.`,D:`Desde Power BI Desktop, personalizar el tema (theme) actual.`}},answer:`B`,alert:``,explanation:`Los temas (themes) de informe son archivos JSON. Un tema JSON puede definir colores de datos, clases de texto (fuentes y tamaños) y estilos específicos de cada objeto visual (visualStyles), como el formato de los gráficos de barras (bar charts), y el mismo archivo se puede importar (Browse for themes) en cualquier informe.`,incorrects_explanation:`• A: PBIVIZ es el formato de paquete de los objetos visuales (visuals) personalizados, no de los temas (themes).
• C: Los temas integrados no contienen la personalización de marca corporativa.
• D: Personalizar el tema actual afecta solo al informe actual y tiene opciones limitadas (p. ej., no permite formato por objeto visual), a menos que se exporte a JSON.`,referencies:`Microsoft Learn – Use report themes in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes)`},347:{question:`Crea un informe de Power BI que muestra datos de temperatura de IoT transmitidos desde un frigorífico. Publica el informe en el servicio Power BI.

Debe recibir una notificación cuando la temperatura supere los cuatro grados Celsius. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Anclar una página del informe a un panel (dashboard) y establecer una alerta en la página.`,B:`Establecer una alerta en un objeto visual (visual) KPI del informe.`,C:`Anclar un objeto visual (visual) de tarjeta (card) a un panel (dashboard) y establecer una alerta en el icono (tile).`,D:`Anclar un objeto visual (visual) de tarjeta (card) a un panel (dashboard) y crear una suscripción (subscription).`}},answer:`C`,alert:``,explanation:`Las alertas de datos (data alerts) se configuran en iconos (tiles) de panel (dashboard) creados a partir de objetos visuales (visuals) de tarjeta (card), KPI o medidor (gauge). Ancle a un panel una tarjeta con la temperatura y agregue una regla de alerta (por encima de 4) en ese icono.`,incorrects_explanation:`• A: Las alertas no están disponibles en los iconos (tiles) de páginas del informe dinámicas ancladas.
• B: No se pueden establecer alertas en los objetos visuales (visuals) de un informe, solo en iconos de panel (dashboard).
• D: Las suscripciones (subscriptions) son instantáneas basadas en una programación, no notificaciones de umbral.`,referencies:`Microsoft Learn – Set data alerts in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts)`},348:{question:`Tiene un conjunto de datos (dataset) importado de Power BI que contiene el modelo de datos que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-348-1.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico. NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-348-2.png`,answers:{"Cambiar el ajuste [opción] de las relaciones mejorará el rendimiento de las consultas del informe.":{1:`Cardinalidad`,2:`Cross filter direction`,3:`Assume Referential Integrity`},"El modelo de datos está organizado en [opción].":{1:`esquema en estrella (star schema)`,2:`esquema en copo de nieve (snowflake schema)`,3:`tabla desnormalizada`}}},answer:{"Cambiar el ajuste [opción] de las relaciones mejorará el rendimiento de las consultas del informe.":`2`,"El modelo de datos está organizado en [opción].":`1`},alert:``,explanation:`Varias relaciones (SeparationReason, Ethnicity, BU, AgeGroup) usan el filtro cruzado (cross-filtering) en ambas direcciones. Los filtros bidireccionales (bidirectional) agregan trabajo de consulta y pueden introducir ambigüedad; establecerlos en Single (la dimensión filtra los hechos) mejora el rendimiento de las consultas.

La tabla de hechos (fact table) Employee está rodeada de tablas de dimensiones (dimension tables) que se relacionan directamente con ella, sin cadenas de dimensión a dimensión, por lo que el modelo es un esquema en estrella (star schema). Assume Referential Integrity solo se aplica a DirectQuery, y la cardinalidad ya es correcta (uno a varios (one-to-many)).`,incorrects_explanation:``,referencies:`Microsoft Learn – Bi-directional relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},349:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Desde Power Query Editor, genera perfiles de los datos que se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-349.png

Las columnas IoT GUID e IoT ID son únicas para cada fila de la consulta. Debe analizar los eventos de IoT por hora y día del año. La solución debe mejorar el rendimiento del conjunto de datos (dataset).

Solución: Divide la columna IoT DateTime en una columna denominada Date y una columna denominada Time.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:`El original indicaba No. Dividir la columna DateTime en Date y Time es la técnica recomendada para reducir la cardinalidad (mejora la compresión) y permite el análisis por día y por hora mediante dimensiones de fecha y de hora, por lo que cumple el objetivo.`,explanation:`Una columna de fecha y hora cuyos valores son casi únicos por fila (fecha + hora hasta el segundo) tiene una cardinalidad muy alta y se comprime mal en VertiPaq. Dividirla en una columna Date y una columna Time es la técnica recomendada por Microsoft para reducir la cardinalidad: Date tiene como máximo 366 valores distintos por año y Time como máximo 86,400, por lo que cada columna se comprime mucho mejor que la fecha y hora combinadas.

La columna Date se puede relacionar con una dimensión de fecha (que proporciona el día del año) y la columna Time con una dimensión de hora (que proporciona la hora), por lo que se admite el análisis por hora y día del año y, a la vez, mejoran el tamaño del modelo y el rendimiento de las consultas.`,incorrects_explanation:`• B: Dividir la fecha y la hora es la técnica estándar de reducción de la cardinalidad; mejora el rendimiento y permite el análisis por día y por hora mediante dimensiones de fecha y de hora.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/power-bi/guidance/star-schema)`},350:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Desde Power Query Editor, genera perfiles de los datos que se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-350.png

Las columnas IoT GUID e IoT ID son únicas para cada fila de la consulta. Debe analizar los eventos de IoT por hora y día del año. La solución debe mejorar el rendimiento del conjunto de datos (dataset).

Solución: Quita la columna IoT GUID y conserva la columna IoT ID.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:`Pregunta de una serie en la que la respuesta oficial varía según la fuente; quitar la columna GUID redundante mejora el rendimiento y no impide el análisis, por lo que se mantiene Sí.`,explanation:`IoT GUID e IoT ID son ambas únicas por fila, por lo que son redundantes. El GUID es una columna de texto largo y de alta cardinalidad que se comprime muy mal; quitarla reduce el tamaño del modelo y mejora el rendimiento, mientras que IoT ID (un entero, que se comprime mejor) sigue identificando cada fila.

La columna IoT DateTime no se modifica, por lo que el análisis por hora y día del año sigue siendo posible.`,incorrects_explanation:`• B: Quitar una columna de texto innecesaria y de alta cardinalidad es una técnica estándar de reducción de datos y no afecta al análisis de fecha y hora.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Optimization guide for Power BI (https://learn.microsoft.com/power-bi/guidance/power-bi-optimization-guide)`},351:{question:`Tiene el modelo de datos de Power BI que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-351-1.png

La tabla Country contiene los siguientes datos.

image/PL-300/PL-300-options-351-2.png

Crea dos roles de seguridad de nivel de fila (row-level security, RLS) denominados Manager y CFO. Tiene previsto publicar el conjunto de datos (dataset) en el servicio Power BI.

Debe crear expresiones DAX para los filtros de RLS. La solución debe cumplir los siguientes requisitos:

• Cada jefe debe ver solo los datos de las tablas Sales y Human Resources de su propio país.
• Se debe impedir que el CFO vea los datos de la tabla Human Resources.
• El CFO debe ver los datos de ventas de todos los países.

¿Cómo debe completar las expresiones DAX para cumplir los requisitos? Para responder, arrastre las expresiones adecuadas a los destinos correctos. Cada expresión puede usarse una vez, más de una vez o ninguna. Es posible que deba arrastrar la barra divisoria entre paneles o desplazarse para ver el contenido.

NOTA: Cada selección correcta vale un punto.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-351-3.png`,answers:{1:`[Country]= "USA"`,2:`[Email]= userprincipalname()`,3:`[Manager]= "CFO"`,4:`False()`,5:`True()`}},answer:{"Human Resources":`4`,Country:`5`},alert:`El original colocaba [Email] = userprincipalname() en Country, mezclando el rol Manager con el del CFO (False() en Human Resources solo tiene sentido para el CFO). Para el CFO, Country debe ser True() para que vea las ventas de todos los países; con el filtro por correo electrónico solo vería USA. No se pudieron extraer las imágenes del texto de esta pregunta y se han reutilizado las de Q358 (la misma pregunta).`,explanation:`El área de respuesta (Human Resources y Country) define el rol CFO. Para la tabla Human Resources, el filtro False() se evalúa como FALSE en todas las filas, por lo que el CFO no ve ningún dato de Human Resources.

Para la tabla Country, True() devuelve todas las filas (equivale a no aplicar ningún filtro), por lo que el CFO ve las ventas de todos los países mediante la relación Country → Sales. Usar aquí [Email] = USERPRINCIPALNAME() restringiría al CFO únicamente a la fila USA (cfo@msn.com), lo que incumple el requisito.

El rol Manager (que no forma parte de esta área de respuesta) usaría [Email] = USERPRINCIPALNAME() en la tabla Country, que se propaga a Sales y Human Resources.`,incorrects_explanation:``,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/power-bi/enterprise/service-admin-rls)
Microsoft Learn – USERPRINCIPALNAME function (DAX) (https://learn.microsoft.com/dax/userprincipalname-function-dax)`},352:{question:`Crea un modelo de datos en Power BI. Los desarrolladores de informes y los usuarios comentan que el modelo de datos es demasiado complejo. El modelo contiene las siguientes tablas.

image/PL-300/PL-300-options-352-1.png

El modelo tiene las siguientes relaciones:

• Hay una relación de uno a uno (one-to-one) entre Sales_Region y Region_Manager.
• Hay más registros en Manager que en Region_Manager, pero cada registro de Region_Manager tiene un registro correspondiente en Manager.
• Hay más registros en Sales_Manager que en Sales_Region, pero cada registro de Sales_Region tiene un registro correspondiente en Sales_Manager.

Debe desnormalizar el modelo en una única tabla. En los informes solo se deben incluir los jefes que estén asociados a una región de ventas.

¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.

NOTA: Hay más de un orden correcto de las opciones de respuesta. Recibirá la puntuación por cualquiera de los órdenes correctos que seleccione.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-352-2.png`,answers:{1:`Combinar (merge) [Region_Manager] y [Manager] mediante un inner join.`,2:`Combinar (merge) [Sales_Manager] y [Sales_Region] mediante un left join.`,3:`Combinar (merge) [Sales_Region] y [Sales_Manager] mediante un inner join.`,4:`Combinar (merge) [Sales_Region] y [Sales_Manager] mediante un inner join como una consulta nueva denominada [Sales_Region_and_Manager].`,5:`Combinar (merge) [Sales_Region] y [Region_Manager] mediante un right join como una consulta nueva denominada [Sales_Region_and_Region_Manager].`,6:`Combinar (merge) [Sales_Region] y [Region_Manager] mediante un inner join.`}},answer:[`1`,`6`,`3`],alert:`El original empezaba con un right join "como una consulta nueva" (E), pero eso crea una tabla adicional y las combinaciones (joins) posteriores sobre Sales_Region no terminan en una única tabla. La secuencia coherente es realizar tres inner joins sobre las consultas existentes (A, F, C), que además excluyen a los jefes sin región.`,explanation:`El objetivo es una única tabla desnormalizada, por lo que cada combinación (join) debe aplicarse a las consultas existentes (para terminar en Sales_Region) en lugar de crear consultas adicionales. Los inner joins conservan solo las filas coincidentes, por lo que solo se mantienen los jefes asociados a una región de ventas.

Combinar Region_Manager con Manager (inner) agrega los nombres de los jefes a la tabla puente (bridge table) y descarta los jefes que no están asignados a ninguna región. Combinar Sales_Region con Region_Manager (inner) incorpora el jefe de región a Sales_Region, y combinar Sales_Region con Sales_Manager (inner) agrega los jefes de ventas. Como las combinaciones hacen referencia a las demás consultas, se acepta más de un orden.`,incorrects_explanation:`• B: Un left join desde Sales_Manager conserva los jefes de ventas que no están asociados a una región y combina en la tabla base incorrecta.
• D: Crear una consulta nueva deja Sales_Region y la consulta nueva como tablas independientes, por lo que el modelo no se reduce a una única tabla.
• E: Crear una consulta nueva no produce una única tabla, y un right join es innecesario para una relación de uno a uno (one-to-one).`,referencies:`Microsoft Learn – Merge queries overview (https://learn.microsoft.com/power-query/merge-queries-overview)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/power-bi/guidance/star-schema)`},353:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Tiene un informe de Power BI que importa una tabla de fechas (date table) y una tabla de ventas de un origen de datos (data source) de base de datos de Azure SQL. La tabla de ventas tiene las siguientes claves externas (foreign keys) de fecha:

• Due Date
• Order Date
• Delivery Date

Debe admitir el análisis de las ventas a lo largo del tiempo en función de todas las claves externas de fecha.

Solución: Para cada clave externa de fecha, agrega relaciones inactivas (inactive relationships) entre la tabla de ventas y la tabla de fechas.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Las relaciones inactivas (inactive relationships) nunca se usan para propagar filtros de forma predeterminada. Los objetos visuales (visuals) y las segmentaciones de datos (slicers) usan solo la relación activa, por lo que crear relaciones inactivas por sí solo no permite a los usuarios analizar las ventas por esas fechas.

Para usar una relación inactiva, también debe crear medidas (measures) que la activen con USERELATIONSHIP dentro de CALCULATE, o bien usar tablas de fechas (date tables) independientes (realizadoras de roles) con relaciones activas.`,incorrects_explanation:`• A: Las relaciones inactivas (inactive relationships) solo preparan el modelo; sin medidas (measures) que usen USERELATIONSHIP (o tablas de fechas (date tables) independientes), no es posible ningún análisis por esas fechas.`,referencies:`Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/power-bi/guidance/relationships-active-inactive)
Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/dax/userelationship-function-dax)`},354:{question:`Tiene las bases de datos de Azure SQL que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-354-1.png

Tiene previsto crear un único archivo PBIX que cumpla los siguientes requisitos:

• Los datos deben consumirse desde la base de datos que corresponda a cada fase (stage) del ciclo de vida de desarrollo.
• NO se deben usar canalizaciones de implementación (deployment pipelines) de Power BI.
• La solución debe minimizar el esfuerzo administrativo.

¿Qué debe hacer? Para responder, seleccione las opciones adecuadas en el área de respuesta.`,options:{type:`hotspot`,subtype:`table`,answers:{Crear:{1:`Un parámetro`,2:`Dos parámetros`,3:`Tres parámetros`},"Tipo de parámetro":{1:`Text`,2:`True/False`,3:`Decimal number`}},answer_image:`image/PL-300/PL-300-options-354-3.png`},answer:{Crear:`1`,"Tipo de parámetro":`1`},alert:``,explanation:`Solo la dirección URL del servidor cambia entre fases (stages) (dev, uat, prod .database.windows.net), por lo que basta con un único parámetro de Power Query que almacene el nombre del servidor. El paso de origen hace referencia al parámetro, y cambiar de entorno solo requiere cambiar su valor (en Desktop o en la configuración del modelo semántico (semantic model) en el servicio).

Los nombres de servidor son cadenas, por lo que el tipo de parámetro debe ser Text.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using parameters (Power Query) (https://learn.microsoft.com/power-query/power-query-query-parameters)`},355:{question:`Está creando un panel (dashboard) mediante el servicio Power BI. Tiene una página del informe existente que contiene tres gráficos.

Debe agregar los gráficos al panel y mantener la interactividad entre los gráficos.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Anclar cada gráfico como un icono (tile).`,B:`Editar las interacciones en el informe y establecer todas las interacciones en Filter.`,C:`Editar el tema (theme) del panel (dashboard) y anclar cada gráfico como un icono (tile).`,D:`Anclar la página del informe como una página dinámica.`}},answer:`D`,alert:``,explanation:`Anclar una página del informe completa como página dinámica agrega la página al panel (dashboard) como un único icono (tile) dinámico. Los objetos visuales (visuals) que contiene siguen siendo interactivos: al seleccionar un valor en un gráfico se filtran de forma cruzada los demás, y las segmentaciones de datos (slicers) siguen funcionando.`,incorrects_explanation:`• A: Los iconos (tiles) de objetos visuales (visuals) anclados individualmente no interactúan entre sí; al seleccionar un icono solo se abre el informe de origen.
• B: Edit interactions solo afecta al comportamiento dentro del informe, no entre iconos independientes del panel (dashboard).
• C: Un tema (theme) de panel solo cambia la apariencia; los iconos individuales siguen sin interactuar.`,referencies:`Microsoft Learn – Pin an entire report page to a Power BI dashboard (https://learn.microsoft.com/power-bi/create-reports/service-dashboard-pin-live-tile-from-report)`},356:{question:`Está creando una consulta que se usará como dimensión Country en un esquema en estrella (star schema). En la siguiente tabla se muestra una instantánea de los datos de origen.

image/PL-300/PL-300-options-356.png

Debe crear la dimensión. La dimensión debe contener una lista de países únicos.

¿Qué dos acciones debe realizar? Cada respuesta correcta presenta parte de la solución.`,options:{type:`multiple`,answers:{A:`Quitar los duplicados de la columna Country.`,B:`Quitar los duplicados de la columna City.`,C:`Quitar los duplicados de la tabla.`,D:`Eliminar la columna City.`,E:`Eliminar la columna Country.`}},answer:[`A`,`D`],alert:``,explanation:`El origen tiene granularidad de ciudad, por lo que los países se repiten. Eliminar la columna City quita el atributo que no pertenece a una dimensión Country, y quitar los duplicados de la columna Country deja exactamente una fila por país.`,incorrects_explanation:`• B: Las ciudades ya son únicas; quitar los duplicados de City conserva todas las filas y los países siguen repitiéndose.
• C: Mientras City siga presente, todas las filas (Country + City) son únicas, por lo que quitar los duplicados de la tabla no tiene ningún efecto.
• E: Country es el atributo que necesita la dimensión.`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/power-bi/guidance/star-schema)
Microsoft Learn – Remove duplicates (Power Query) (https://learn.microsoft.com/power-query/working-with-duplicates)`},357:{question:`Tiene un informe de Power BI que contiene tres páginas. Las páginas se usan para analizar las ventas en varios países. Agrega una segmentación de datos (slicer) denominada Country a cada página del informe.

Debe configurar el informe para que cumpla los siguientes requisitos:

• Cuando un usuario selecciona un país en la primera página, el informe debe filtrar las demás páginas.
• La segunda y la tercera página deben mostrar solo los resultados filtrados.

¿Qué tarea debe realizar para cada requisito? Para responder, arrastre la tarea adecuada al requisito correcto. Cada tarea puede usarse una vez, más de una vez o ninguna. Es posible que deba arrastrar la barra divisoria entre paneles o desplazarse para ver el contenido.

NOTA: Cada selección correcta vale un punto.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-357.png`,answers:{1:`Agregar el campo Country a los filtros de todas las páginas`,2:`Configurar la segmentación de datos (slicer) Country para que se sincronice en todas las páginas`,3:`Configurar la segmentación de datos (slicer) Country para que se sincronice solo en la segunda y la tercera página`,4:`Ocultar la segmentación de datos (slicer) Country en la segunda y la tercera página`}},answer:{"Cuando un usuario selecciona un país en la primera página, el informe debe filtrar las demás páginas":`2`,"La segunda y la tercera página deben mostrar solo los resultados filtrados":`4`},alert:``,explanation:`Sincronizar la segmentación de datos (slicer) Country en todas las páginas (panel Sync slicers) hace que una selección en la primera página se aplique a las demás páginas.

Ocultar la segmentación de datos sincronizada en la segunda y la tercera página mantiene el filtro aplicado en ellas, pero los usuarios no pueden cambiarlo, por lo que esas páginas muestran solo los resultados filtrados desde la primera página.`,incorrects_explanation:``,referencies:`Microsoft Learn – Sync separate slicers in Power BI reports (https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-slicers#sync-and-use-slicers-on-other-pages)`},358:{question:`Tiene el modelo de datos de Power BI que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-358-1.png

La tabla Country contiene los siguientes datos.

image/PL-300/PL-300-options-358-2.png

Crea dos roles de seguridad de nivel de fila (row-level security, RLS) denominados Manager y CFO. Tiene previsto publicar el conjunto de datos (dataset) en el servicio Power BI.

Debe crear expresiones DAX para los filtros de RLS. La solución debe cumplir los siguientes requisitos:

• Cada jefe debe ver solo los datos de las tablas Sales y Human Resources de su propio país.
• Se debe impedir que el CFO vea los datos de la tabla Human Resources.
• El CFO debe ver los datos de ventas de todos los países.

¿Cómo debe completar las expresiones DAX para cumplir los requisitos? Para responder, arrastre las expresiones adecuadas a los destinos correctos. Cada expresión puede usarse una vez, más de una vez o ninguna. Es posible que deba arrastrar la barra divisoria entre paneles o desplazarse para ver el contenido.

NOTA: Cada selección correcta vale un punto.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-358-3.png`,answers:{1:`[Country]= "USA"`,2:`[Email]= userprincipalname()`,3:`[Manager]= "CFO"`,4:`False()`,5:`True()`}},answer:{"Human Resources":`4`,Country:`5`},alert:``,explanation:`Estos filtros definen el rol CFO. False() en la tabla Human Resources no devuelve ninguna fila, por lo que el CFO no puede ver ningún dato de Human Resources.

True() en la tabla Country conserva todos los países, por lo que, mediante la relación Country → Sales, el CFO ve las ventas de todos los países. Un filtro como [Email] = USERPRINCIPALNAME() o [Country] = "USA" restringiría al CFO a un único país.`,incorrects_explanation:``,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/power-bi/enterprise/service-admin-rls)`},359:{question:`Está creando un informe de Power BI. Los usuarios verán el informe en su dispositivo móvil.

Debe configurar el informe para que muestre datos en función de la ubicación de cada usuario.

¿Qué dos acciones debe realizar? Cada respuesta correcta presenta parte de la solución.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Para las columnas pertinentes, establecer sinónimos (synonyms) que coincidan con términos geográficos comunes.`,B:`Desde Power Query Editor, detectar los tipos de datos de las columnas pertinentes.`,C:`Usar las columnas del tipo de datos geography en todos los objetos visuales (visuals).`,D:`Crear una jerarquía (hierarchy) para las columnas del tipo de datos geography.`,E:`En Data Category, establecer la categoría de datos (data category) geográficos para las columnas pertinentes.`}},answer:[`C`,`E`],alert:`La parte sobre la categoría geográfica (E) es clara; la segunda opción (C) es la más defendible, pero la redacción del examen es ambigua.`,explanation:`El filtrado geográfico en las aplicaciones (apps) móviles de Power BI se basa en columnas categorizadas como datos geográficos (City, State or Province, Country/Region) en Power BI Desktop mediante la propiedad Data Category.

Los objetos visuales (visuals) del informe deben usar esas columnas categorizadas para que la aplicación móvil pueda filtrar el informe por los valores que coincidan con la ubicación del dispositivo.`,incorrects_explanation:`• A: Los sinónimos (synonyms) los usa Q&A, no el filtrado basado en la ubicación.
• B: Los tipos de datos por sí solos no marcan una columna como geográfica; se requiere la categoría de datos (data category).
• D: Las jerarquías (hierarchies) permiten explorar en profundidad (drill down), pero no son necesarias para el filtrado por ubicación.`,referencies:`Microsoft Learn – Filter a report by geographic location in the Power BI mobile apps (https://learn.microsoft.com/power-bi/consumer/mobile/mobile-apps-geographic-filtering)
Microsoft Learn – Specify data categories in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-data-categorization)`},360:{question:`Tiene un informe de Power BI que contiene una página. La página contiene lo siguiente:

• Una forma denominada Shape 1
• Una tarjeta (card) denominada Sales Summary
• Un gráfico de barras agrupadas (clustered bar chart) denominado Sales by Region

Debe asegurarse de que Sales Summary se represente encima de Shape 1.

¿Qué debe modificar?`,options:{type:`single`,answers:{A:`Tab order en el panel Selection`,B:`Layer order en el panel Selection`,C:`Maintain layer order en la configuración General del objeto visual (visual)`,D:`Vertical alignment en la configuración de Canvas`}},answer:`B`,alert:``,explanation:`La lista Layer order del panel Selection controla el orden Z de los objetos de la página: los elementos situados más arriba en la lista se representan encima. Mover Sales Summary por encima de Shape 1 hace que la tarjeta (card) se represente delante de la forma.`,incorrects_explanation:`• A: Tab order controla la navegación con el teclado, no el apilamiento de los objetos visuales (visuals).
• C: Maintain layer order solo evita que un objeto visual seleccionado pase al frente; no establece el orden.
• D: Vertical alignment coloca la página en el lienzo (canvas), no el apilamiento de los objetos visuales.`,referencies:`Microsoft Learn – Use the Selection pane to manage focus and layer order (https://learn.microsoft.com/power-bi/create-reports/desktop-accessibility-creating-tools)`},361:{question:`Usa Power Query Editor para obtener una vista previa de los datos de comentarios de los clientes. Debe usar AI Insights para agregar una columna de datos enriquecidos basada en los comentarios de los clientes. La solución debe identificar lo siguiente:

• Sobre qué comentan los clientes con más frecuencia
• Si a los clientes les gusta el producto de su empresa
• El idioma de los comentarios

¿Qué servicio de AI Insights debe usar para cada salida? Para responder, arrastre los servicios adecuados a las salidas correctas. Cada servicio puede usarse una vez, más de una vez o ninguna. Es posible que deba arrastrar la barra divisoria entre paneles o desplazarse para ver el contenido.

NOTA: Cada selección correcta vale un punto.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-361.png`,answers:{1:`Image Tagging`,2:`Key Phrase Extraction`,3:`Language Detection`,4:`Sentiment Analysis`}},answer:{"Sobre qué comentan los clientes con más frecuencia":`2`,"Si a los clientes les gusta el producto de su empresa":`4`,"El idioma de los comentarios":`3`},alert:``,explanation:`Key Phrase Extraction devuelve los temas principales de cada texto, lo que revela sobre qué comentan los clientes con más frecuencia. Sentiment Analysis devuelve una puntuación de negativo a positivo, que muestra si a los clientes les gusta el producto. Language Detection devuelve el nombre del idioma y el código ISO de cada texto.

Image Tagging funciona con imágenes, no con comentarios de texto.`,incorrects_explanation:``,referencies:`Microsoft Learn – Use AI Insights in Power BI Desktop (https://learn.microsoft.com/power-bi/connect-data/desktop-ai-insights)
Microsoft Learn – Tutorial: Use Cognitive Services in Power BI (https://learn.microsoft.com/power-bi/connect-data/service-tutorial-use-cognitive-services)`},362:{question:`Está creando un modelo de Power BI en Power BI Desktop.

Debe crear una tabla calculada (calculated table) denominada Numbers que contenga todos los enteros de -100 a 100.

¿Cómo debe completar el cálculo DAX? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.

Numbers = [Box 1] [Box 2]`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`GENERATE`,2:`GENERATEALL`,3:`GENERATESERIES`},"Box 2":{1:`( 100, 1, 200 )`,2:`( -100, 100, 1 )`,3:`( -1, -100, 100 )`}},answer_image:`image/PL-300/PL-300-options-362.png`},answer:{"Box 1":`3`,"Box 2":`2`},alert:``,explanation:`GENERATESERIES(StartValue, EndValue [, IncrementValue]) devuelve una tabla de una sola columna (columna Value) con una serie aritmética.

Numbers = GENERATESERIES ( -100, 100, 1 )

GENERATE y GENERATEALL devuelven el producto cartesiano de dos tablas y no pueden crear una serie numérica. (100, 1, 200) devolvería una tabla vacía (el inicio es mayor que el final) y (-1, -100, 100) también es un intervalo no válido.`,incorrects_explanation:``,referencies:`Microsoft Learn – GENERATESERIES function (DAX) (https://learn.microsoft.com/dax/generateseries-function)`},363:{question:`Tiene un informe de Power BI denominado ReportA. Tiene un inquilino de Power BI (Power BI tenant) que permite a los usuarios exportar datos.

Debe asegurarse de que los consumidores de ReportA no puedan exportar ningún dato de los objetos visuales (visuals).

¿Qué dos acciones debe realizar? Cada respuesta correcta presenta una solución completa.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Desde Power BI Desktop, modificar la configuración de Data Load.`,B:`Desde el servicio Power BI, modificar la configuración de Report settings.`,C:`Desde Power BI Desktop, modificar la configuración de Report settings.`,D:`Desde el servicio Power BI, modificar los permisos del conjunto de datos (dataset).`}},answer:[`B`,`C`],alert:`El original indicaba B y D. La opción de exportación por informe existe tanto en Power BI Desktop (Report settings del archivo actual) como en el servicio; los permisos del conjunto de datos (dataset) no impiden exportar datos resumidos y afectarían a otros informes. Correctas: B y C.`,explanation:`La opción Export data por informe (No export allowed / Summarized data only / Summarized and underlying data) está disponible en dos lugares: en Power BI Desktop, en File > Options and settings > Options > Current file > Report settings, y en el servicio Power BI, en Settings del informe. Establecerla en No export allowed en cualquiera de los dos lugares bloquea la exportación desde todos los objetos visuales (visuals) de ReportA, por lo que cada una es una solución completa.`,incorrects_explanation:`• A: La configuración de Data Load controla la detección de tipos, las relaciones y la carga, no la exportación.
• D: Cambiar los permisos del conjunto de datos (dataset) (por ejemplo, quitar Build) no bloquea de forma fiable la exportación de datos resumidos desde los objetos visuales (visuals) y afecta a todos los informes que usan el conjunto de datos, no solo a ReportA.`,referencies:`Microsoft Learn – Export data from visualizations (https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-export-data)`},364:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Tiene un informe de Power BI que importa una tabla de fechas (date table) y una tabla de ventas de un origen de datos (data source) de base de datos de Azure SQL. La tabla de ventas tiene las siguientes claves externas (foreign keys) de fecha:

• Due Date
• Order Date
• Delivery Date

Debe permitir el análisis de las ventas a lo largo del tiempo en función de las tres fechas al mismo tiempo.

Solución: Desde el panel Fields, cambia el nombre de la tabla de fechas a Due Date. Usa una expresión DAX para crear Order Date y Delivery Date como tablas calculadas (calculated tables). Crea relaciones activas entre la tabla de ventas y cada tabla de fechas.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`Esto implementa dimensiones realizadoras de roles (role-playing dimensions) con una tabla de fechas (date table) física por rol. Cada tabla tiene su propia relación activa con la clave externa (foreign key) correspondiente, por lo que los usuarios pueden filtrar y agrupar por Due Date, Order Date y Delivery Date de forma independiente y simultánea (por ejemplo, con tres segmentaciones de datos (slicers)).

Las tablas calculadas (calculated tables) se pueden crear como copias de la tabla de fechas, por ejemplo, Order Date = 'Due Date' o ALL ( 'Due Date' ).`,incorrects_explanation:`• B: Duplicar la tabla de fechas (date table) para cada rol con relaciones activas es el patrón recomendado para analizar todas las fechas al mismo tiempo.`,referencies:`Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/power-bi/guidance/relationships-active-inactive)
Microsoft Learn – Create calculated tables in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-calculated-tables)`},365:{question:`Tiene datos en una hoja de cálculo de Microsoft Excel como se muestra en la siguiente tabla.

image/PL-300/PL-300-options-365.png

Debe usar Power Query para limpiar y transformar el conjunto de datos (dataset). La solución debe cumplir los siguientes requisitos:

• Si la columna discount devuelve un error, se debe usar un descuento de 0.05.
• Se deben mantener todas las filas de datos.
• Se debe minimizar el esfuerzo administrativo.

¿Qué debe hacer en Power Query Editor?`,options:{type:`single`,answers:{A:`Seleccionar Keep Errors.`,B:`Editar la consulta en el grupo Query Errors.`,C:`Seleccionar Replace Errors.`,D:`Seleccionar Remove Errors.`}},answer:`C`,alert:``,explanation:`Replace Errors sustituye cada valor de error de la columna seleccionada por un valor fijo (0.05) en un solo paso y conserva todas las filas.`,incorrects_explanation:`• A: Keep Errors conserva solo las filas con errores y quita el resto.
• B: El grupo Query Errors lo crean los informes de errores para solucionar problemas; editarlo no corrige los valores de origen.
• D: Remove Errors elimina las filas que contienen errores, por lo que no se mantienen todas las filas.`,referencies:`Microsoft Learn – Dealing with errors in Power Query (https://learn.microsoft.com/power-query/dealing-with-errors)`},366:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Tiene un informe de Power BI que importa una tabla de fechas (date table) y una tabla de ventas de un origen de datos (data source) de base de datos de Azure SQL. La tabla de ventas tiene las siguientes claves externas (foreign keys) de fecha:

• Due Date
• Order Date
• Delivery Date

Debe permitir el análisis de las ventas a lo largo del tiempo en función de las tres fechas al mismo tiempo.

Solución: Crea medidas (measures) que usan la función DAX USERELATIONSHIP para filtrar las ventas según las relaciones inactivas (inactive relationships) entre la tabla de ventas y la tabla de fechas.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Con una única tabla de fechas (date table), cada medida (measure) activa una relación a la vez. Una segmentación de datos (slicer) en la tabla de fechas filtra las tres medidas por las mismas fechas, por lo que no se puede filtrar por Order Date, Due Date y Delivery Date de forma independiente al mismo tiempo.

Analizar por las tres fechas simultáneamente requiere dimensiones realizadoras de roles (role-playing dimensions): una tabla de fechas independiente para cada rol, cada una con una relación activa.`,incorrects_explanation:`• A: Las medidas (measures) con USERELATIONSHIP comparten un mismo contexto de filtro (filter context) de fecha, por lo que las tres fechas no se pueden analizar de forma independiente al mismo tiempo.`,referencies:`Microsoft Learn – Active vs inactive relationship guidance (https://learn.microsoft.com/power-bi/guidance/relationships-active-inactive)
Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/dax/userelationship-function-dax)`},367:{question:`Desde Power Query Editor, intenta ejecutar una consulta y recibe el siguiente mensaje de error.

DataSource.Error: Could not find file.

¿Cuáles son dos causas posibles del error? Cada respuesta correcta presenta una solución completa.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`El archivo está bloqueado.`,B:`Se usó un nivel de privacidad (privacy level) incorrecto para el origen de datos (data source).`,C:`El archivo al que se hace referencia se movió a una nueva ubicación.`,D:`No tiene permisos para el archivo.`}},answer:[`C`,`D`],alert:`La causa del archivo movido (C) es clara; la causa de los permisos (D) es la segunda opción más defendible, aunque un archivo bloqueado también podría producir errores de acceso.`,explanation:`"Could not find file" significa que Power Query no puede llegar al archivo en la ruta configurada. Esto ocurre cuando el archivo se movió, se cambió de nombre o se eliminó, o cuando la cuenta que ejecuta la consulta no tiene permiso para la carpeta o el archivo, en cuyo caso no se puede resolver la ruta.`,incorrects_explanation:`• A: Un archivo bloqueado devuelve un error de uso compartido o de acceso (archivo en uso por otro proceso), no "could not find file".
• B: Los problemas de nivel de privacidad (privacy level) generan errores Formula.Firewall al combinar orígenes.`,referencies:`Microsoft Learn – Power Query privacy levels (https://learn.microsoft.com/power-bi/enterprise/desktop-privacy-levels)
Microsoft Learn – Troubleshooting refresh scenarios (https://learn.microsoft.com/power-bi/connect-data/refresh-troubleshooting-refresh-scenarios)`},368:{question:`Tiene una colección de informes para el departamento de RR. HH. de su empresa.

Debe crear una visualización para el departamento de RR. HH. que muestre los recuentos históricos de empleados y prediga las tendencias durante los próximos seis meses.

¿Qué tipo de visualización debe usar?`,options:{type:`single`,answers:{A:`elementos influyentes clave (key influencers)`,B:`gráfico de cinta (ribbon chart)`,C:`gráfico de líneas (line chart)`,D:`gráfico de dispersión (scatter chart)`}},answer:`C`,alert:``,explanation:`Un gráfico de líneas (line chart) muestra la tendencia histórica sobre un eje de fechas continuo, y su panel Analytics incluye una característica Forecast (suavizado exponencial) en la que se puede establecer la duración de la previsión (forecast), por ejemplo, seis meses.`,incorrects_explanation:`• A: El objeto visual de elementos influyentes clave (key influencers) explica los factores que impulsan una métrica; no realiza previsiones (forecasts).
• B: Un gráfico de cinta (ribbon chart) muestra los cambios de clasificación entre categorías y no tiene previsión.
• D: Un gráfico de dispersión (scatter chart) muestra la relación entre dos medidas (measures) y no tiene previsión.`,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/power-bi/transform-model/desktop-analytics-pane)`},369:{question:`Debe crear un objeto visual (visual) que compare el beneficio de 10 categorías de productos para un trimestre seleccionado.

¿Cuál es el mejor objeto visual para lograr el objetivo?`,options:{type:`single`,answers:{A:`un gráfico de áreas (area chart)`,B:`un gráfico de embudo (funnel chart)`,C:`un gráfico de barras agrupadas (clustered bar chart)`,D:`un gráfico de líneas (line chart)`}},answer:`C`,alert:``,explanation:`Comparar una medida (measure) (beneficio) entre un conjunto pequeño de categorías discretas en un único momento es el uso clásico de un gráfico de barras (bar chart): las barras comparten una línea base común, por lo que las diferencias de longitud son fáciles de comparar y las etiquetas de categoría son fáciles de leer.`,incorrects_explanation:`• A: Los gráficos de áreas (area charts) muestran la evolución de un valor sobre un eje continuo, como el tiempo.
• B: Los gráficos de embudo (funnel charts) muestran las fases (stages) secuenciales de un proceso, no categorías independientes.
• D: Los gráficos de líneas (line charts) muestran tendencias a lo largo del tiempo; conectar categorías no relacionadas con una línea es engañoso.`,referencies:`Microsoft Learn – Visualization types in Power BI (https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a)`},370:{question:`Tiene un informe de Power BI que contiene el objeto visual (visual) de tabla que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-370.png

Debe modificar el objeto visual para que muestre los datos con el diseño requerido. (La segunda ilustración con el diseño de destino y el resto del texto de los requisitos faltan en el origen; en la pregunta original del examen, el destino muestra Total Sales y Total Cost como filas y las fechas de pedido como columnas.)

¿Qué tipo de objeto visual y qué opción de formato debe usar? Para responder, seleccione las opciones adecuadas en el área de respuesta.`,options:{type:`hotspot`,subtype:`table`,answers:{Tipo:{1:`Matriz (matrix)`,2:`Tarjeta de varias filas (multi-row card)`,3:`Tabla`},Formato:{1:`Establecer Rows subtotals en Off.`,2:`Establecer Stepped layout en Off.`,3:`Establecer Switch values to rows en On.`}}},answer:{Tipo:`1`,Formato:`3`},alert:`El original respondía "Establecer Stepped layout en Off", pero la ilustración de destino (que falta en el PDF) muestra las medidas (measures) como filas; para ello, se debe activar "Switch values to rows". La confianza es baja porque no se han conservado el texto ni la segunda imagen de la pregunta.`,explanation:`Todas las opciones de formato ofrecidas (Row subtotals, Stepped layout, Switch values to rows) existen solo para el objeto visual (visual) de matriz (matrix), por lo que el tipo de objeto visual debe ser Matriz.

Para mostrar las medidas (measures) (Total Sales y Total Cost) como encabezados de fila en lugar de como columnas, use la opción de la tarjeta (card) Values Switch values to rows = On (Format > Values > Options). Stepped layout solo cambia la sangría de las jerarquías (hierarchies) de filas y no cambiaría la orientación de las medidas.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create a matrix visual in Power BI (https://learn.microsoft.com/power-bi/visuals/desktop-matrix-visual)`},371:{question:`Tiene un modelo de Power BI que contiene los siguientes datos.

image/PL-300/PL-300-options-371.png

La tabla Date se relaciona con la tabla Sales mediante las columnas Date.

Debe crear una tabla calculada (calculated table) que contenga las ventas totales de cada año natural. ¿Cómo debe completar la expresión DAX? Para responder, seleccione las opciones adecuadas en el área de respuesta.

SalesSummary =
[Box 1] ( Sales, [Box 2], "Sales", SUM ( Sales[Sale] ) )`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`ROLLUP`,2:`SELECTCOLUMNS`,3:`SUMMARIZE`},"Box 2":{1:`Date[Date]`,2:`Date[Year]`,3:`Sales[Date]`}}},answer:{"Box 1":`3`,"Box 2":`2`},alert:``,explanation:`SUMMARIZE agrupa una tabla por una o varias columnas (incluidas las columnas de tablas relacionadas a las que se llega mediante relaciones de varios a uno (many-to-one)) y puede agregar columnas con agregaciones. Agrupar Sales por la columna relacionada 'Date'[Year] devuelve una fila por año natural con sus ventas totales.

SalesSummary =
SUMMARIZE (
    Sales,
    'Date'[Year],
    "Sales", SUM ( Sales[Sale] )
)

ROLLUP es solo un modificador que se usa dentro de SUMMARIZE, y SELECTCOLUMNS no agrupa filas. Agrupar por Date[Date] o Sales[Date] devolvería una fila por día, no por año.`,incorrects_explanation:``,referencies:`Microsoft Learn – SUMMARIZE function (DAX) (https://learn.microsoft.com/dax/summarize-function-dax)`},372:{question:`Tiene un modelo de datos de Power BI que contiene una tabla denominada Employees. La tabla tiene las siguientes columnas:

• Employee Name
• Email Address
• Start Date
• Job Title

Está implementando seguridad de nivel de fila (row-level security, RLS) dinámica. Debe crear un filtro de tabla que cumpla los siguientes requisitos:

• Los usuarios deben ver solo sus propios datos de empleado.
• La expresión DAX debe funcionar tanto en Power BI Desktop como en el servicio Power BI.

¿Qué expresión debe usar?`,options:{type:`single`,image:`image/PL-300/PL-300-options-372.png`,answers:{A:`[Email Address] = USERNAME()`,B:`[Employee Name] = USERPRINCIPALNAME()`,C:`[Email Address] = USERPRINCIPALNAME()`,D:`[Employee Name] = USERNAME()`}},answer:`C`,alert:`El original indicaba B, pero, según la imagen, la opción B compara [Employee Name] con USERPRINCIPALNAME(), que nunca coincidirán. La correcta es C: [Email Address] = USERPRINCIPALNAME(), que funciona igual en Desktop y en el servicio.`,explanation:`USERPRINCIPALNAME() devuelve el UPN del usuario (user@domain, normalmente la dirección de correo electrónico) tanto en Power BI Desktop como en el servicio Power BI, por lo que debe compararse con la columna Email Address.

USERNAME() devuelve DOMAIN\\user en Power BI Desktop y el UPN solo en el servicio, por lo que no se comporta de forma coherente en ambos.`,incorrects_explanation:`• A: USERNAME() devuelve DOMAIN\\user en Power BI Desktop, que no coincide con la dirección de correo electrónico.
• B: El UPN es un identificador con formato de correo electrónico; nunca coincide con el nombre para mostrar del empleado.
• D: USERNAME() no es coherente entre Desktop y el servicio, y se compara con el nombre en lugar del correo electrónico.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/power-bi/enterprise/service-admin-rls)
Microsoft Learn – USERPRINCIPALNAME function (DAX) (https://learn.microsoft.com/dax/userprincipalname-function-dax)`},373:{question:`Tiene una aplicación (app) de administración de proyectos que está completamente hospedada en Microsoft Teams. La aplicación se desarrolló con Microsoft Power Apps.

Debe crear un informe de Power BI que se conecte a la aplicación de administración de proyectos.

¿Qué conector debe seleccionar?`,options:{type:`single`,answers:{A:`Microsoft Teams Personal Analytics`,B:`SQL Server database`,C:`Dataverse`,D:`Dataflows`}},answer:`C`,alert:``,explanation:`Las aplicaciones (apps) de Power Apps creadas y hospedadas en Microsoft Teams almacenan sus datos en Dataverse for Teams. Power BI Desktop se conecta a esas tablas con el conector Dataverse.`,incorrects_explanation:`• A: Teams Personal Analytics informa sobre la actividad de un usuario en Teams, no sobre los datos de la aplicación (app).
• B: Una aplicación completamente hospedada en Teams almacena sus datos en Dataverse for Teams, no en SQL Server.
• D: Dataflows se conecta a los flujos de datos (dataflows) de Power BI/Power Platform, no a las tablas de la aplicación.`,referencies:`Microsoft Learn – Create a Power BI report using a Dataverse for Teams table (https://learn.microsoft.com/power-apps/teams/create-a-power-bi-report)
Microsoft Learn – About the Dataverse for Teams environment (https://learn.microsoft.com/power-platform/admin/about-teams-environment)`},374:{question:`Tiene un informe de Power BI que contiene una página. La página contiene los siguientes objetos visuales (visuals):

• Una tarjeta (card)
• Una matriz (matrix)
• Un gráfico de barras (bar chart)

Debe configurar la página para asegurarse de que la tarjeta y el gráfico de barras no se vean afectados cuando un usuario explore en profundidad la matriz. La tarjeta y el gráfico de barras deben cambiar cuando un usuario seleccione una celda de la matriz.

¿Qué debe configurar? Para responder, seleccione las opciones adecuadas en el área de respuesta.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-374.png`,answers:{"Tipo de objeto visual (visual)":{1:`Gráfico de barras (bar chart)`,2:`Tarjeta (card)`,3:`Matriz (matrix)`},Establecer:{1:`Edit Interactions en Filter`,2:`Edit Interactions en None`,3:`Apply drill down filters en Selected visual`}}},answer:{"Tipo de objeto visual (visual)":`3`,Establecer:`1`},alert:`La interacción "Filter" desde la matriz (matrix) es la respuesta más defendible; el comportamiento al explorar en profundidad (drill down) depende de la opción "Drilling filters other visuals", que está desactivada de forma predeterminada.`,explanation:`Las interacciones se configuran en el objeto visual (visual) de origen, por lo que debe seleccionar la matriz (matrix) y usar Edit interactions para establecer la tarjeta (card) y el gráfico de barras (bar chart) en Filter. Así, al seleccionar una celda de la matriz se filtran ambos objetos visuales.

Las acciones de explorar en profundidad (drill down) afectan a otros objetos visuales solo cuando la opción Drilling filters other visuals está habilitada. Dejarla desactivada (el valor predeterminado) hace que la tarjeta y el gráfico de barras no se vean afectados cuando el usuario explora en profundidad la matriz.`,incorrects_explanation:``,referencies:`Microsoft Learn – Change how visuals interact in a Power BI report (https://learn.microsoft.com/power-bi/create-reports/service-reports-visual-interactions)`},375:{question:`Está creando un modelo de Power BI para analizar el inventario. Carga datos en tres tablas denominadas Date, Product e Inventory. La tabla Inventory se relaciona con las tablas Date y Product mediante relaciones de uno a varios (one-to-many). Los datos de inventario se registran a diario sin excepciones. La cantidad de inventario correcta de un producto determinado en un mes es el último valor registrado de ese mes.

Debe escribir una medida (measure) DAX que muestre el valor de inventario correcto cuando un usuario analice el inventario por año, mes o fecha.

¿Cómo debe completar la medida? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.

Last Inventory Count =
[Box 1] (
    SUM ( 'Inventory'[QuantityAvailable] ),
    [Box 2] ( 'Date'[Date] )
)`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`AllSelected`,2:`Calculate`,3:`CalculateTable`},"Box 2":{1:`LastDate`,2:`LastNonBlankValue`,3:`Max`}},answer_image:`image/PL-300/PL-300-options-375.png`},answer:{"Box 1":`2`,"Box 2":`1`},alert:``,explanation:`El inventario es una medida (measure) semiaditiva: no se debe sumar a lo largo del tiempo, sino tomarse en la última fecha del período. LASTDATE('Date'[Date]) devuelve la última fecha del contexto de filtro (filter context) actual (del año, mes o día) y CALCULATE evalúa la suma de la cantidad solo para esa fecha.

Last Inventory Count =
CALCULATE (
    SUM ( 'Inventory'[QuantityAvailable] ),
    LASTDATE ( 'Date'[Date] )
)

Como los datos se registran todos los días, la última fecha del período siempre tiene valores. LASTNONBLANKVALUE requiere dos argumentos, MAX devuelve un valor escalar que no se puede usar directamente como filtro aquí y ALLSELECTED/CALCULATETABLE no devuelven el valor de la medida.`,incorrects_explanation:``,referencies:`Microsoft Learn – LASTDATE function (DAX) (https://learn.microsoft.com/dax/lastdate-function-dax)
Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/dax/calculate-function-dax)`},376:{question:`Crea un conjunto de datos de Power BI (Power BI dataset) que contiene la tabla que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-376.png

Debe hacer que la tabla esté disponible como tipo de datos de la organización en Microsoft Excel.

¿Cómo debe configurar las propiedades de la tabla? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"Row label":{1:`Cost Center`,2:`Headcount`,3:`ID`,4:`Name`},"Key column":{1:`Cost Center`,2:`Headcount`,3:`ID`,4:`Name`},"Is featured table":{1:`No`,2:`Sí`}}},answer:{"Row label":`4`,"Key column":`3`,"Is featured table":`2`},alert:`El original tenía Cost Center como Row label (parece ser solo el valor predeterminado de la imagen). La etiqueta de fila debe ser la columna más descriptiva de la unidad de negocio, Name; se mantienen ID como clave y Sí.`,explanation:`Para exponer una tabla como tipo de datos de la organización en Excel, establezca Is featured table en Sí.

Row label es el valor descriptivo que se muestra en la celda de Excel y se usa para identificar la fila, por lo que debe ser la columna más descriptiva de una unidad de negocio: Name. Key column debe contener valores únicos y no en blanco para hacer coincidir las filas: ID.`,incorrects_explanation:``,referencies:`Microsoft Learn – Set featured tables in Power BI Desktop for Excel (https://learn.microsoft.com/power-bi/collaborate-share/service-create-excel-featured-tables)
Microsoft Learn – Access Power BI featured tables in Excel organization data types (https://learn.microsoft.com/power-bi/collaborate-share/service-excel-featured-tables)`},377:{question:`Usa Power Query Editor para obtener una vista previa de los datos que se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-377-1.png

Debe limpiar y transformar la consulta de modo que se mantengan todas las filas de datos y que los valores de error de la columna discount se reemplacen por un descuento de 0.05. La solución debe minimizar el esfuerzo administrativo.

¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-377-2.png`,answers:{1:`Para la columna discount, cambiar Data Type a Whole Number.`,2:`Seleccionar la columna price.`,3:`Seleccionar la columna discount.`,4:`Seleccionar Replace Errors para reemplazar cada valor de error por 0.05.`,5:`Para la columna discount, cambiar Data Type a Decimal Number.`}},answer:[`3`,`4`,`5`],alert:``,explanation:`Primero seleccione la columna discount y, a continuación, use Replace Errors para sustituir cada valor de error por 0.05 (se conservan todas las filas). Por último, establezca el tipo de datos de la columna (actualmente Any) en Decimal Number, porque los descuentos son valores fraccionarios como 0.08.`,incorrects_explanation:`• A: Whole Number redondearía los descuentos fraccionarios (0.08 → 0).
• B: Los errores están en la columna discount, no en price.`,referencies:`Microsoft Learn – Dealing with errors in Power Query (https://learn.microsoft.com/power-query/dealing-with-errors)
Microsoft Learn – Data types in Power Query (https://learn.microsoft.com/power-query/data-types)`},378:{question:`Tiene una consulta denominada All Sales que importa datos de ventas en un modelo de Power BI. Tiene previsto crear un esquema en estrella (star schema) separando las columnas en consultas independientes y realizando transformaciones adicionales.

La solución debe cumplir los siguientes requisitos:

• Usar All Sales como origen de otras tres consultas denominadas Sales Fact, Product Dimension y Customer Dimension.
• Minimizar el esfuerzo de mantenimiento.

¿Qué debe hacer para crear la consulta Sales Fact y en qué consulta debe desactivar Enable load? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"Para crear Sales Fact":{1:`Duplicar la consulta All Sales.`,2:`Duplicar la consulta Customer Dimension.`,3:`Hacer referencia a la consulta All Sales.`,4:`Hacer referencia a la consulta Customer Dimension.`},"Desactivar Enable data load en":{1:`All Sales`,2:`Customer Dimension`,3:`Product Dimension`,4:`Sales Fact`}},answer_image:`image/PL-300/PL-300-options-378.png`},answer:{"Para crear Sales Fact":`3`,"Desactivar Enable data load en":`1`},alert:``,explanation:`Al hacer referencia a All Sales se crea una consulta nueva cuyo origen es la salida de All Sales. Cualquier cambio realizado en All Sales (origen de datos (data source), pasos de limpieza compartidos) se propaga automáticamente a Sales Fact, Product Dimension y Customer Dimension, lo que minimiza el mantenimiento. Al duplicar se copiarían todos los pasos en consultas independientes que se deben mantener por separado.

All Sales es solo una consulta de almacenamiento provisional (staging). Desactivar Enable load en ella la mantiene fuera del modelo (lo que evita una tabla ancha redundante), mientras que las tres consultas derivadas se siguen cargando.`,incorrects_explanation:``,referencies:`Microsoft Learn – Referencing Power Query queries (https://learn.microsoft.com/en-us/power-bi/guidance/power-query-referenced-queries)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},379:{question:`Tiene un modelo de Power BI que contiene los siguientes datos.

image/PL-300/PL-300-options-379.png

La tabla Date se relaciona con la tabla Sales mediante las columnas Date. El modelo contiene la siguiente medida (measure) DAX.

Total Sales = SUM(Sales[Sale])

Debe crear otra medida denominada Previous Quarter para mostrar las ventas de un trimestre antes del período seleccionado.

¿Qué cálculo DAX debe usar?`,options:{type:`single`,answers:{A:`CALCULATE([Total Sales], DATEADD('Date'[Date], -1, QUARTER))`,B:`CALCULATE([Total Sales], DATESQTD('Date'[Date]))`,C:`TOTALQTD([Total Sales], 'Date'[Date])`,D:`CALCULATE([Total Sales], PARALLELPERIOD('Date'[Date], 1, QUARTER))`}},answer:`A`,alert:``,explanation:`DATEADD('Date'[Date], -1, QUARTER) desplaza un trimestre hacia atrás las fechas del contexto de filtro (filter context) actual. Usado como argumento de filtro de CALCULATE, evalúa [Total Sales] para el período de un trimestre antes del período seleccionado.`,incorrects_explanation:`• B: DATESQTD devuelve las fechas del trimestre actual hasta la fecha, no el trimestre anterior.
• C: TOTALQTD es una forma abreviada de CALCULATE(expr, DATESQTD(dates)); devuelve el acumulado hasta la fecha del trimestre actual.
• D: PARALLELPERIOD con un intervalo positivo (1) desplaza hacia delante, al trimestre siguiente; se necesitaría -1.`,referencies:`Microsoft Learn – DATEADD function (DAX) (https://learn.microsoft.com/en-us/dax/dateadd-function-dax)
Microsoft Learn – PARALLELPERIOD function (DAX) (https://learn.microsoft.com/en-us/dax/parallelperiod-function-dax)
Microsoft Learn – DATESQTD function (DAX) (https://learn.microsoft.com/en-us/dax/datesqtd-function-dax)`},380:{question:`Tiene un informe de Power BI que contiene el objeto visual (visual) de tabla que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-380-1.png

Debe modificar el objeto visual para que se muestre como en la siguiente ilustración.

image/PL-300/PL-300-options-380-2.png

¿Cómo debe configurar el objeto visual? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{Tipo:{1:`Matriz (matrix)`,2:`Tarjeta de varias filas (multi-row card)`,3:`Tabla`},Formato:{1:`Establecer Rows subtotals en Off.`,2:`Establecer Stepped layout en Off.`,3:`Establecer Switch values to rows en On.`}}},answer:{Tipo:`1`,Formato:`3`},alert:``,explanation:`El diseño de destino dinamiza los datos: las fechas pasan a ser encabezados de columna y las medidas (measures) (Total Cost, Total Sales) pasan a ser encabezados de fila. Dinamizar las fechas en columnas requiere un objeto visual (visual) de matriz (matrix) (OrderDate en Columns, ambas medidas en Values).

De forma predeterminada, una matriz muestra varios valores en paralelo en las columnas. Al activar Switch values to rows (denominado Show on rows en versiones más recientes, en la tarjeta (card) Values), cada medida se coloca en su propia fila.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create a matrix visual in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/desktop-matrix-visual)`},381:{question:`Tiene un informe de Power BI que contiene los campos que se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-381.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Para reemplazar todas las medidas (measures) DAX implícitas usadas en el objeto visual (visual), se debe crear [opción].":{1:`una medida explícita (explicit measure)`,2:`dos medidas explícitas (explicit measures)`,3:`tres medidas explícitas (explicit measures)`},"Para cambiar cómo se agrega el campo Product Cost en objetos visuales (visuals) adicionales, debe cambiar [opción].":{1:`categoría de datos (data category)`,2:`el tipo de datos`,3:`la expresión DAX`,4:`el ajuste Summarization`}}},answer:{"Para reemplazar todas las medidas (measures) DAX implícitas usadas en el objeto visual (visual), se debe crear [opción].":`2`,"Para cambiar cómo se agrega el campo Product Cost en objetos visuales (visuals) adicionales, debe cambiar [opción].":`4`},alert:``,explanation:`El objeto visual (visual) usa dos medidas implícitas (implicit measures): Sum of Sales Amount y Sum of Product Cost (Year en el eje X es solo una columna de agrupación). Reemplazarlas requiere dos medidas explícitas (explicit measures), por ejemplo Total Sales = SUM(SalesDetails[Sales Amount]) y Total Cost = SUM(SalesDetails[Product Cost]).

La agregación (aggregation) predeterminada que se aplica cuando se agrega una columna numérica a objetos visuales nuevos se controla con la propiedad Summarization de la columna (pestaña Column tools o panel Properties), p. ej., Sum, Average, Count o Don't summarize.`,incorrects_explanation:``,referencies:`Microsoft Learn – Tutorial: Create your own measures in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-tutorial-create-measures)
Microsoft Learn – Work with aggregates (sum, average, and so on) in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/service-aggregates)`},382:{question:`Tiene un conjunto de datos de Power BI (Power BI dataset) que contiene datos trimestrales de rendimiento de ventas. Debe permitir que los gerentes revisen los datos en un formato que cumpla los siguientes requisitos:

• Está optimizado para la impresión.
• Representa los datos en los formatos de Microsoft Excel, Word, PowerPoint y PDF.

¿Qué debe crear?`,options:{type:`single`,answers:{A:`un informe paginado (paginated report)`,B:`una aplicación (app) de plantilla`,C:`un informe interactivo`,D:`un panel (dashboard)`}},answer:`A`,alert:``,explanation:`Los informes paginados (paginated reports) son informes con precisión de píxel, orientados a páginas y diseñados para la impresión y la generación de PDF. Se pueden exportar a los formatos PDF, Excel, Word, PowerPoint, CSV, XML, MHTML y de imagen, lo que satisface ambos requisitos.`,incorrects_explanation:`• B: Una aplicación (app) de plantilla es una forma de empaquetar y distribuir contenido, no un formato de informe optimizado para la impresión.
• C: Los informes interactivos de Power BI están diseñados para la exploración en pantalla y no se pueden exportar a Word.
• D: Los paneles (dashboards) son lienzos (canvases) de supervisión de una sola página sin control del diseño de impresión ni exportación a Word.`,referencies:`Microsoft Learn – What are paginated reports in Power BI? (https://learn.microsoft.com/en-us/power-bi/paginated-reports/paginated-reports-report-builder-power-bi)
Microsoft Learn – Export reports from Power BI to other formats (https://learn.microsoft.com/en-us/power-bi/consumer/end-user-export)`},383:{question:`Está configurando un informe de Power BI para la accesibilidad, como se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-383.png

Debe cambiar los colores predeterminados de los tres objetos visuales (visuals) para que el informe sea más accesible para los usuarios que tienen deficiencia en la visión de los colores.

¿Qué dos ajustes debe configurar en la ventana Customize theme? Cada respuesta correcta presenta parte de la solución.

NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`First-level elements colors`,B:`Theme colors`,C:`Divergent colors`,D:`Sentiment colors`}},answer:[`C`,`D`],alert:`El original indicaba B y C (Theme colors y Divergent colors). Los colores predeterminados del KPI (verde/rojo) y de la cascada (aumento/disminución) provienen de Sentiment colors, y el degradado de la tabla, de Divergent colors, por lo que la respuesta más defendible es C y D.`,explanation:`Los tres objetos visuales (visuals) usan colores que provienen de dos paletas concretas del tema (theme). El objeto visual de KPI (verde cuando se cumple el objetivo, rojo cuando no) y el gráfico de cascada (waterfall chart) (Increase en verde, Decrease en rojo) usan Sentiment colors (bueno / neutro / malo). La combinación rojo/verde es el problema clásico de la deficiencia en la visión de los colores.

La tabla usa un degradado de color de formato condicional (conditional formatting), cuyos colores predeterminados de mínimo/centro/máximo provienen de Divergent colors en el tema.

Por lo tanto, cambiar Sentiment colors y Divergent colors a una paleta apta para personas con daltonismo cambia los colores predeterminados de los tres objetos visuales.`,incorrects_explanation:`• A: First-level elements colors afecta al texto, los fondos y otros elementos del informe que no son datos, no a los colores de datos de estos objetos visuales (visuals).
• B: Theme colors define la paleta de datos categóricos (series/categorías); los colores mostrados del KPI, del aumento/disminución de la cascada y del degradado provienen de las paletas de opinión y divergente.`,referencies:`Microsoft Learn – Use report themes in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes)
Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports)`},384:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) que contiene los orígenes de datos (data sources) que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-384-1.png

Debe configurar los niveles de privacidad (privacy levels) de los orígenes de datos. ¿Qué debe configurar para cada origen de datos? Para responder, seleccione las opciones adecuadas en el área de respuesta.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-384-2.png`,answers:{"Datos de evaluaciones de empleados":{1:`None`,2:`Organizational`,3:`Private`,4:`Public`},"Oportunidades de ventas":{1:`None`,2:`Organizational`,3:`Private`,4:`Public`}}},answer:{"Datos de evaluaciones de empleados":`3`,"Oportunidades de ventas":`2`},alert:``,explanation:`Private es para datos sensibles o confidenciales: un origen privado no se puede plegar (compartir) con ningún otro origen de datos (data source), incluidos otros orígenes privados. Esto corresponde a los datos de evaluaciones de empleados.

Organizational limita la visibilidad a un grupo de confianza dentro de la organización; se puede combinar con otros orígenes de la organización y públicos, pero no se expone públicamente. Esto corresponde a las oportunidades de ventas, que solo deben estar disponibles internamente.`,incorrects_explanation:``,referencies:`Microsoft Learn – Power BI Desktop privacy levels (https://learn.microsoft.com/en-us/power-bi/enterprise/desktop-privacy-levels)`},385:{question:`Tiene un informe de Power BI que contiene un objeto visual (visual) de tabla con una medida (measure) denominada Revenue. La medida Revenue devuelve valores dentro de un intervalo de 0 a 5.

Debe dar formato al objeto visual para que la columna Revenue muestre un color de fondo específico según el intervalo de valores que se muestra en la siguiente tabla.

image/PL-300/PL-300-options-385-1.png

¿Qué tres acciones debe realizar en secuencia en Power BI Desktop? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-385-2.png`,answers:{1:`Abrir el cuadro de diálogo Font color de la columna Revenue.`,2:`Establecer Format style en Field value.`,3:`Abrir el cuadro de diálogo Background color de la columna Revenue.`,4:`Establecer Format style en Rules.`,5:`Agregar y configurar una regla nueva para cada intervalo de valores.`}},answer:[`3`,`4`,`5`],alert:``,explanation:`El requisito es un color de fondo, por lo que se abre el cuadro de diálogo de formato condicional (conditional formatting) Background color de Revenue (no Font color). Como cada color se aplica a un intervalo de valores discreto, Format style debe ser Rules (Field value requeriría una medida (measure) que devolviera el código de color). Por último, se agrega una regla por intervalo (=0, >0 y <=2, >2 y <=3, >3 y <=4, >4) con su color.`,incorrects_explanation:``,referencies:`Microsoft Learn – Apply conditional formatting in tables and matrixes (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting)`},386:{question:`Está usando Power Query Editor para obtener una vista previa de los datos de una columna denominada Max Temp. Las estadísticas de la columna y la distribución de valores se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-386-1.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-386-2.png`,answers:{"El valor que aparece con más frecuencia en la columna es [opción].":{1:`25`,2:`41`,3:`45`,4:`1431`},"El valor no NULL más pequeño de la columna es [opción].":{1:`0`,2:`17`,3:`24`,4:`33`}}},answer:{"El valor que aparece con más frecuencia en la columna es [opción].":`3`,"El valor no NULL más pequeño de la columna es [opción].":`3`},alert:``,explanation:`En el gráfico Value distribution, la barra más alta (la situada más a la izquierda) tiene la etiqueta 45, por lo que 45 es el valor más frecuente.

El panel Column statistics muestra Min = 24. Los valores vacíos (null) se cuentan por separado y Min no los tiene en cuenta, por lo que 24 es el valor no nulo más pequeño. 0 es incorrecto porque el recuento de Zero es 0.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},387:{question:`Tiene un modelo semántico (semantic model) que tiene los permisos que se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-387-1.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Los usuarios del grupo finance pueden [opción] el modelo semántico (semantic model).":{1:`asignar etiquetas de confidencialidad (sensitivity labels) a`,2:`usar Analyze in Excel con`,3:`eliminar`},"Los usuarios del grupo corp pueden [opción] el modelo semántico (semantic model).":{1:`conceder el permiso Build para`,2:`conceder el permiso Read para`,3:`quitar una tabla de`}},answer_image:`image/PL-300/PL-300-options-387-2.png`},answer:{"Los usuarios del grupo finance pueden [opción] el modelo semántico (semantic model).":`2`,"Los usuarios del grupo corp pueden [opción] el modelo semántico (semantic model).":`2`},alert:`Se mantiene la respuesta. Se ha corregido la explicación: Analyze in Excel requiere el permiso Build (no solo Read), que el grupo finance tiene.`,explanation:`Finance tiene Read y Build. Analyze in Excel se conecta al modelo semántico (semantic model) para crear tablas dinámicas nuevas, lo que requiere el permiso Build, por lo que los usuarios de finance pueden usarlo. Asignar etiquetas de confidencialidad (sensitivity labels) o eliminar el modelo requiere derechos de contributor/member/admin del área de trabajo (workspace), no permisos de elemento.

Corp tiene Read, Reshare y Build. Reshare permite a un usuario compartir el modelo semántico con otras personas, lo que les concede acceso Read. Quitar una tabla requeriría permiso de escritura en el modelo.`,incorrects_explanation:``,referencies:`Microsoft Learn – Semantic model permissions (https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-permissions)
Microsoft Learn – Build permission for shared semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-build-permissions)
Microsoft Learn – Analyze in Excel (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-analyze-in-excel)`},388:{question:`Tiene una suscripción (subscription) a Microsoft 365 que contiene los recursos que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-388.png

Crea un panel (dashboard) nuevo que usa filtros de seguridad de nivel de fila (row-level security, RLS). Define un rol nuevo denominado Consultants.

¿A qué recurso puede asignar el rol Consultants?`,options:{type:`single`,answers:{A:`Group2`,B:`Team1`,C:`Sales reports`,D:`Group1`}},answer:`A`,alert:`El original indicaba C (el área de trabajo (workspace) Sales reports), pero un rol de RLS se asigna a usuarios o grupos, no a un área de trabajo. Los grupos de Microsoft 365 (Group1, Team1) no se admiten como miembros de roles de RLS; el grupo habilitado para correo Group2, que contiene a todos los consultores, es la respuesta correcta.`,explanation:`La pertenencia a los roles de RLS se administra en el servicio Power BI, en la página Security del modelo semántico (semantic model). Los miembros pueden ser usuarios individuales, grupos de seguridad (security groups) o grupos de distribución (habilitados para correo). Los grupos de Microsoft 365 no se admiten como miembros de roles de RLS.

Group2 es un grupo habilitado para correo que contiene a todos los consultores, por lo que es el recurso al que se puede asignar el rol Consultants.`,incorrects_explanation:`• B: Team1 está respaldado por un grupo de Microsoft 365 (no admitido para RLS) y contiene a todos los empleados, no solo a los consultores.
• C: Sales reports es un área de trabajo (workspace). Los roles de RLS se asignan a usuarios o grupos, no a áreas de trabajo; el área de trabajo es solo el lugar donde reside el modelo semántico (semantic model).
• D: Group1 es un grupo de Microsoft 365, que no se puede agregar como miembro de un rol de RLS.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)`},389:{question:`Tiene un informe de Power BI que contiene la tabla que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-389.png

La tabla contiene formato condicional (conditional formatting) que muestra qué tiendas están por encima, cerca o por debajo de la cuota mensual de devoluciones. Debe asegurarse de que la tabla sea accesible para los consumidores de informes que tienen deficiencia en la visión de los colores.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Agregar texto alternativo (alt text) que enumere los valores de la tabla.`,B:`Cambiar los iconos para usar una forma distinta para cada color.`,C:`Quitar los iconos y usar en su lugar colores de fondo rojo, amarillo y verde.`,D:`Mover los iconos de formato condicional (conditional formatting) a un informe de información sobre herramientas (tooltip).`}},answer:`B`,alert:``,explanation:`Actualmente los iconos solo se diferencian por el color (círculos rojos, amarillos y verdes). Las directrices de accesibilidad indican que el color no debe ser la única forma de transmitir información. Usar un conjunto de iconos en el que cada estado tenga una forma distinta (por ejemplo, un conjunto de símbolos o flechas) transmite el estado mediante la forma además del color.`,incorrects_explanation:`• A: Los lectores de pantalla leen el texto alternativo (alt text); no ayuda a los usuarios videntes que no pueden distinguir los colores.
• C: Los colores de fondo siguen dependiendo solo del color (y rojo/verde es el par más difícil para muchos usuarios).
• D: Mover los iconos a una información sobre herramientas (tooltip) los oculta y sigue dependiendo solo del color.`,referencies:`Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports)
Microsoft Learn – Apply conditional formatting in tables and matrixes (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting)`},390:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) que contiene una tabla denominada Opportunity. La tabla Opportunity contiene una columna denominada Qualification. La columna Qualification contiene valores entre 0 y 1.

Debe crear una medida (measure) nueva para puntuar las oportunidades en una escala de bajo, medio y alto.

¿Cómo debe completar la fórmula DAX? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.

Sales Qualification =
IF(
    'Opportunity'[Qualification] < 0.5,
    "Low",
    [Box 1] (
        'Opportunity'[Qualification] > 0.7,
        [Box 2],
        [Box 3]
    )
)`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`ELSE`,2:`IF`,3:`IF.EAGER`,4:`OR`},"Box 2":{1:`HIGH`,2:`LOW`,3:`MEDIUM`},"Box 3":{1:`HIGH`,2:`LOW`,3:`MEDIUM`}}},answer:{"Box 1":`2`,"Box 2":`1`,"Box 3":`3`},alert:``,explanation:`Un IF anidado clasifica el valor: por debajo de 0.5 es Low; de lo contrario, un segundo IF comprueba > 0.7 y devuelve High cuando es verdadero, y Medium para los valores restantes (de 0.5 a 0.7).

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

ELSE no es una función DAX, IF.EAGER funcionaría pero no es necesaria y OR no devuelve un valor.`,incorrects_explanation:``,referencies:`Microsoft Learn – IF function (DAX) (https://learn.microsoft.com/en-us/dax/if-function-dax)`},391:{question:`Tiene un informe de Power BI que contiene un objeto visual (visual) de tabla. El objeto visual contiene una columna denominada ColumnA. La columna contiene números enteros comprendidos entre 1 y 20.

Debe usar formato condicional (conditional formatting) para cumplir los siguientes requisitos:

• Comparar visualmente los valores sin tener que leer el texto que contiene el número.
• Mostrar un formato diferente para cada valor distinto.
• Ocultar el valor numérico de ColumnA.
• Minimizar el esfuerzo de desarrollo.

¿Qué formato debe usar?`,options:{type:`single`,answers:{A:`color de fondo`,B:`color de fuente`,C:`iconos`,D:`barras de datos`}},answer:`D`,alert:``,explanation:`Las barras de datos dibujan una barra cuya longitud es proporcional al valor, por lo que cada uno de los 20 valores obtiene una barra distinta y directamente comparable sin tener que configurar reglas. El cuadro de diálogo de barras de datos tiene una opción Show bar only que oculta el propio número.`,incorrects_explanation:`• A: El color de fondo no oculta el número y 20 tonos de degradado son difíciles de comparar.
• B: El color de fuente mantiene visible el número y es difícil de comparar entre 20 valores.
• C: Los conjuntos de iconos solo tienen unos pocos iconos; un icono diferente para cada uno de los 20 valores requeriría muchas reglas personalizadas.`,referencies:`Microsoft Learn – Apply conditional formatting in tables and matrixes (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-conditional-table-formatting)`},392:{question:`Tiene una carpeta que contiene 50 archivos JSON. Debe usar Power BI Desktop para que los metadatos de los archivos estén disponibles como un único modelo semántico (semantic model). La solución NO debe almacenar los datos de los archivos JSON.

¿Qué tipo de origen de datos (data source) debe usar y qué transformación debe realizar? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"Tipo de origen de datos (data source)":{1:`Folder`,2:`JSON`,3:`Text/CSV`},Transformación:{1:`Combinar los archivos de la columna Content.`,2:`Eliminar la columna Attribute.`,3:`Eliminar la columna Content.`,4:`Expandir la columna Attribute.`}},answer_image:`image/PL-300/PL-300-options-392.png`},answer:{"Tipo de origen de datos (data source)":`1`,Transformación:`3`},alert:``,explanation:`El conector Folder devuelve una fila por archivo con columnas de metadatos (Name, Extension, Date accessed/modified/created, Attributes, Folder Path) más una columna Content que contiene el binario de cada archivo.

Quitar la columna Content conserva solo los metadatos, por lo que el contenido de los archivos no se almacena en el modelo. Combinar o expandir incorporaría datos de los archivos o atributos adicionales; el conector JSON lee el contenido de un único archivo.`,incorrects_explanation:``,referencies:`Microsoft Learn – Folder connector (https://learn.microsoft.com/en-us/power-query/connectors/folder)
Microsoft Learn – Combine files overview (https://learn.microsoft.com/en-us/power-query/combine-files-overview)`},393:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) denominado Model1. Debe crear una medida (measure) que muestre el resultado de ventas de las unidades azules. La solución debe mantener el filtro existente.

¿Cómo debe completar la expresión DAX? Para responder, seleccione las opciones adecuadas en el área de respuesta.

NOTA: Cada selección correcta vale un punto.

Sales =
[Box 1] (
    [Sales],
    [Box 2] ('Unit'[Color] = "blue")
)`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`CALCULATE`,2:`CALCULATETABLE`,3:`MAX`,4:`SUM`},"Box 2":{1:`CROSSFILTER`,2:`FILTER`,3:`ISFILTERED`,4:`KEEPFILTERS`}}},answer:{"Box 1":`1`,"Box 2":`4`},alert:``,explanation:`CALCULATE evalúa [Sales] en un contexto de filtro (filter context) modificado. Un argumento de filtro booleano como 'Unit'[Color] = "blue" normalmente reemplaza cualquier filtro existente en 'Unit'[Color]. Al incluirlo en KEEPFILTERS se interseca el filtro nuevo con el existente, por lo que se mantiene el contexto de filtro actual.

Sales =
CALCULATE(
    [Sales],
    KEEPFILTERS('Unit'[Color] = "blue")
)`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – KEEPFILTERS function (DAX) (https://learn.microsoft.com/en-us/dax/keepfilters-function-dax)`},394:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) denominado Model1 que contiene dos tablas denominadas DimDate y FactSales. Existe una relación activa entre DimDate y FactSales. DimDate está marcada como tabla de fechas (date table).

FactSales contiene los siguientes datos.

Date | Sales amount
9 de mayo de 2024 | 10
9 de mayo de 2023 | 15
1 de mayo de 2023 | 20
29 de mayo de 2023 | 25

Model1 contiene la siguiente medida (measure):

Previous Year Sales = CALCULATE([Sales Amount], PREVIOUSYEAR('Date'[Date]))

Tiene un informe que usa Model1. El informe tiene una sola página del informe con un filtro de nivel de página establecido en el 9 de mayo de 2024. El resultado de la medida Previous Year se muestra en un objeto visual (visual) de tarjeta (card).

¿Qué valor aparece en el objeto visual de tarjeta?`,options:{type:`single`,answers:{A:`10`,B:`15`,C:`35`,D:`60`}},answer:`D`,alert:`El original indicaba B (15), como si la medida (measure) usara SAMEPERIODLASTYEAR. La medida de la ilustración usa PREVIOUSYEAR, que devuelve todo el año anterior (2023), por lo que el resultado es 15 + 20 + 25 = 60 (D).`,explanation:`La medida (measure) usa PREVIOUSYEAR, no SAMEPERIODLASTYEAR. PREVIOUSYEAR devuelve todas las fechas del año natural anterior con respecto a la última fecha del contexto actual. Con el filtro en el 9 de mayo de 2024, devuelve todas las fechas de 2023.

Por lo tanto, se incluyen las tres filas de 2023: 15 + 20 + 25 = 60.`,incorrects_explanation:`• A: 10 son las ventas de la propia fecha filtrada (9 de mayo de 2024).
• B: 15 (solo el 9 de mayo de 2023) sería el resultado de SAMEPERIODLASTYEAR, no de PREVIOUSYEAR.
• C: 35 no corresponde a todo 2023 ni a una única fecha paralela.`,referencies:`Microsoft Learn – PREVIOUSYEAR function (DAX) (https://learn.microsoft.com/en-us/dax/previousyear-function-dax)
Microsoft Learn – SAMEPERIODLASTYEAR function (DAX) (https://learn.microsoft.com/en-us/dax/sameperiodlastyear-function-dax)`},395:{question:`Usa Power BI Desktop para importar dos tablas denominadas Customer y Contacts.

La tabla Customer contiene las siguientes columnas:

• CustomerName
• Customer ID
• Website

La tabla Contacts contiene las siguientes columnas:

• Contact ID
• Contact Email
• Contact Name
• Customer Name

Se usa un formulario de contacto web para rellenar la tabla Contacts. Los datos no están saneados. Debe crear una combinación para las tablas Customer y Contacts.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Deshabilitar la coincidencia aproximada (fuzzy matching).`,B:`Habilitar la coincidencia aproximada (fuzzy matching).`,C:`Establecer Join Kind en Left Outer.`,D:`Establecer Join Kind en Full Outer.`}},answer:`B`,alert:``,explanation:`La única clave común es el nombre del cliente, y los valores de Contacts se escriben libremente en un formulario web, por lo que contendrán errores tipográficos y diferencias de mayúsculas y minúsculas y de espaciado. Una combinación (join) de coincidencia exacta omitiría muchas filas. La coincidencia aproximada (fuzzy matching) compara el texto por similitud (con un umbral configurable y opciones como omitir mayúsculas y minúsculas) y puede combinar (merge) valores que no son exactamente idénticos.`,incorrects_explanation:`• A: La coincidencia exacta es el valor predeterminado y falla con texto sin sanear.
• C: El tipo de combinación (join) solo controla qué filas se conservan; no ayuda a hacer coincidir valores incoherentes.
• D: Igual que C: cambiar el tipo de combinación no resuelve el problema de coincidencia.`,referencies:`Microsoft Learn – Fuzzy merge (https://learn.microsoft.com/en-us/power-query/merge-queries-fuzzy-match)
Microsoft Learn – Merge queries overview (https://learn.microsoft.com/en-us/power-query/merge-queries-overview)`},396:{question:`Tiene un inquilino de Fabric (Fabric tenant) que hospeda los modelos semánticos (semantic models) que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-396.png

La opción de fecha y hora automática del modelo está habilitada.

Debe reducir el tamaño del modelo y, al mismo tiempo, mantener la capacidad de analizar las ventas de productos por mes y trimestre.

¿Qué dos acciones debe realizar? Cada respuesta correcta presenta parte de la solución.

NOTA: Cada respuesta correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Crear una tabla Date y seleccionar Mark as Date Table.`,B:`Deshabilitar la opción auto date/time.`,C:`Quitar la relación entre la tabla Product y la tabla Sales.`,D:`Deshabilitar la carga de la tabla Date.`,E:`Crear una relación entre la tabla Date y la tabla Sales.`}},answer:[`A`,`B`],alert:`El original indicaba B y E. La ilustración muestra que el modelo solo tiene las tablas Product y Sales, sin ninguna tabla Date, por lo que se debe crear (A) antes de poder relacionarla. La combinación más defendible es A y B, aunque también habrá que crear la relación.`,explanation:`Con la fecha y hora automática habilitada, Power BI crea una tabla de fechas (date table) oculta para cada columna de fecha. Sales tiene tres columnas de fecha (Order Date, Ship Date, Delivered Date), por lo que tres tablas ocultas aumentan el tamaño del modelo. Deshabilitar la fecha y hora automática las quita.

Para conservar el análisis por mes y trimestre, el modelo necesita su propia tabla de fechas. La ilustración muestra que el modelo aún no tiene ninguna tabla Date, por lo que debe crear una (y marcarla como tabla de fechas); después se relaciona con Sales mediante Order Date.`,incorrects_explanation:`• C: Quitar la relación Product–Sales interrumpe el análisis por producto y no reduce el tamaño de forma significativa.
• D: No hay ninguna tabla Date en el modelo, y una tabla de fechas (date table) que no se carga no se puede usar para el análisis.
• E: No hay ninguna tabla Date en el modelo que se pueda relacionar; primero se debe crear una.`,referencies:`Microsoft Learn – Auto date/time guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/auto-date-time)
Microsoft Learn – Create date tables in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables)
Microsoft Learn – Set and use date tables in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-date-tables)`},397:{question:`Tiene un modelo semántico (semantic model). Debe configurar la seguridad de nivel de fila (row-level security, RLS) para restringir el acceso a los datos de los usuarios que tienen los permisos de Viewer.

¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-397.png`,answers:{1:`Publicar el modelo semántico (semantic model).`,2:`Desde el servicio Power BI, asignar el rol de RLS nuevo a los usuarios.`,3:`Desde Microsoft Power BI Desktop, crear un rol de RLS nuevo mediante un filtro DAX.`,4:`Asignar a los usuarios el rol Contributor del área de trabajo (workspace) de Power BI.`}},answer:[`3`,`1`,`2`],alert:`El original tenía "Asignar el rol Contributor del área de trabajo (workspace)" como tercer paso, lo que contradice su propia explicación: RLS no se aplica a los Contributor. El tercer paso correcto es asignar el rol de RLS nuevo a los usuarios desde el servicio Power BI.`,explanation:`Los roles de RLS y sus expresiones de filtro DAX se definen en Power BI Desktop. Después, el modelo se publica en el servicio Power BI, donde los usuarios o grupos se agregan al rol desde la página Security del modelo semántico (semantic model).

Asignar el rol Contributor del área de trabajo (workspace) es incorrecto: los usuarios Admin, Member y Contributor tienen derechos de edición en el modelo semántico y RLS no se les aplica. RLS solo restringe a los usuarios con acceso Viewer (lectura).`,incorrects_explanation:``,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Roles in workspaces (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},398:{question:`Tiene un modelo semántico (semantic model) denominado Model1 que contiene datos de ventas. Debe asegurarse de que Model1 se actualice el primer día de cada mes para incluir los datos de ventas del mes anterior.

¿Qué debe configurar?`,options:{type:`single`,answers:{A:`una puerta de enlace de datos local (on-premises data gateway)`,B:`un flujo de Microsoft Power Automate`,C:`una actualización incremental (incremental refresh)`,D:`una actualización programada (scheduled refresh)`}},answer:`D`,alert:`Se mantiene D, pero la explicación original decía que la actualización programada (scheduled refresh) permite elegir el día del mes; actualmente solo admite una frecuencia diaria o semanal. Un flujo de Power Automate con periodicidad mensual también sería válido.`,explanation:`La actualización programada (scheduled refresh) del servicio Power BI ejecuta actualizaciones automáticamente a las horas configuradas. Es la forma nativa y de menor esfuerzo de actualizar Model1 según una programación periódica.

Nota: el programador integrado ofrece frecuencias diarias o semanales con franjas horarias. Una actualización solo el día 1 de cada mes se programaría de forma diaria o semanal, o se desencadenaría mediante un flujo de Power Automate. Entre las opciones, una actualización programada es la respuesta esperada.`,incorrects_explanation:`• A: Una puerta de enlace (gateway) solo proporciona conectividad con orígenes locales; no programa nada.
• B: Un flujo de Power Automate puede desencadenar una actualización (refresh) de forma periódica, pero es un componente adicional en comparación con la actualización programada (scheduled refresh) nativa.
• C: La actualización incremental (incremental refresh) define qué particiones (partitions) se actualizan, no cuándo se ejecuta la actualización.`,referencies:`Microsoft Learn – Configure scheduled refresh (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh)
Microsoft Learn – Incremental refresh and real-time data for semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview)`},399:{question:`Usa Power Query Editor para revisar la consulta que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-399.png

Debe asegurarse de que cada fila contenga la región correcta. ¿Qué columna debe seleccionar y qué acción debe realizar? Para responder, seleccione las opciones adecuadas en el área de respuesta.`,options:{type:`hotspot`,subtype:`table`,answers:{Columna:{1:`Jan-24`,2:`Region`,3:`State`},Acción:{1:`Fill down.`,2:`Fill up.`,3:`Reemplazar los valores.`,4:`Anular la dinamización (unpivot) de la columna.`}}},answer:{Columna:`2`,Acción:`1`},alert:``,explanation:`Region contiene New England solo en la primera fila; las filas siguientes (Maine, Massachusetts, New York) son null. Fill down en la columna Region reemplaza cada null por el último valor no nulo situado encima, por lo que cada fila obtiene su región.

Fill up copiaría los valores de abajo (no hay ninguno), Replace values requeriría codificar de forma rígida cada valor y Unpivot cambia la forma de la tabla.`,incorrects_explanation:``,referencies:`Microsoft Learn – Fill values in a column (https://learn.microsoft.com/en-us/power-query/fill-values-column)`},400:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) que contiene las siguientes tablas.

image/PL-300/PL-300-options-400.png

Debe configurar el modo de almacenamiento (storage mode) de las tablas Customer y Geography para optimizar el rendimiento de las consultas. ¿Qué debe configurar para cada tabla? Para responder, seleccione las opciones adecuadas en el área de respuesta.`,options:{type:`hotspot`,subtype:`table`,answers:{Customer:{1:`DirectQuery`,2:`Dual`,3:`Import`},Geography:{1:`DirectQuery`,2:`Dual`,3:`Import`}}},answer:{Customer:`2`,Geography:`2`},alert:`El requisito del texto original de la pregunta no se ha conservado en el PDF; se ha supuesto que consiste en optimizar el rendimiento de las consultas, como indica la explicación.`,explanation:`Customer es una dimensión relacionada tanto con una tabla de hechos (fact table) DirectQuery (Sales) como con una tabla de hechos Import (Survey Response). Establecerla en Dual permite al motor usar la copia almacenada en caché cuando se consulta con Survey Response y consultar el origen cuando se combina con Sales, lo que evita relaciones limitadas entre grupos de origen.

Geography filtra los hechos a través de Customer. Establecerla también en Dual mantiene Geography en el mismo grupo de origen que Customer para ambas rutas de consulta (Import y DirectQuery), por lo que todo el copo de nieve (snowflake) funciona de forma eficiente con cualquiera de las tablas de hechos.`,incorrects_explanation:``,referencies:`Microsoft Learn – Manage storage mode in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode)
Microsoft Learn – Use composite models in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-composite-models)`},401:{question:`Tiene un área de trabajo de Fabric (Fabric workspace) que contiene los elementos que se muestran en la siguiente tabla. (Ilustración no disponible en el origen.)

Debe poner contenido a disposición del departamento de dirección y del departamento de contabilidad de su empresa. La solución debe cumplir los siguientes requisitos:

• El departamento de dirección debe tener acceso de visualización a los informes Headcount y Department Expenses.
• El departamento de dirección NO debe poder ver ningún otro informe actual o futuro.
• El departamento de dirección NO debe poder crear informes nuevos mediante los modelos semánticos (semantic models).
• El departamento de contabilidad solo debe poder ver el informe Company Expenses.
• El departamento de contabilidad debe poder crear informes nuevos mediante el modelo semántico Expenses.

La solución debe seguir el principio de privilegio mínimo (principle of least privilege) y minimizar el esfuerzo administrativo.

¿Cómo debe poner el contenido a disposición de los usuarios de cada departamento? Para responder, seleccione las opciones adecuadas en el área de respuesta. (Área de respuesta no disponible en el origen.)

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"Departamento de dirección":{1:`Publicar una aplicación (app) (con una audiencia que contenga solo los informes Headcount y Department Expenses, sin permiso Build).`},"Departamento de contabilidad":{1:`Compartir el informe Company Expenses y permitir a los destinatarios crear contenido con el modelo semántico (semantic model) asociado (Expenses).`}}},answer:{"Departamento de dirección":`1`,"Departamento de contabilidad":`1`},alert:`El original asignaba al departamento de contabilidad el rol Viewer del área de trabajo (workspace) (e incluso hablaba de usuarios de dirección), lo que le daría acceso a todos los informes y contradice los requisitos. La solución de privilegio mínimo es compartir el informe Company Expenses con el permiso Build. Las imágenes y las opciones no están disponibles, por lo que la confianza es baja.`,explanation:`Dirección: una aplicación (app) (o una audiencia de la aplicación) expone solo los informes que usted incluya, por lo que los directivos ven Headcount y Department Expenses, pero ningún otro contenido actual o futuro del área de trabajo (workspace). El permiso Build en los modelos semánticos (semantic models) no se concede a menos que usted lo permita explícitamente. Un rol del área de trabajo expondría todos los elementos del área de trabajo.

Contabilidad: el rol Viewer del área de trabajo mostraría todos los informes, lo que infringe "solo el informe Company Expenses". Compartir directamente el informe Company Expenses, con la opción que permite a los destinatarios crear contenido con el modelo semántico subyacente, concede Read en ese informe más Build en el modelo semántico Expenses, lo que constituye el privilegio mínimo.`,incorrects_explanation:``,referencies:`Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps)
Microsoft Learn – Share Power BI reports and dashboards with coworkers and others (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-share-dashboards)
Microsoft Learn – Roles in workspaces (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)`},402:{question:`Tiene un modelo semántico (semantic model) denominado Model1. Debe asegurarse de que los usuarios puedan verificar que los datos de Model1 cumplen los estándares corporativos.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Promocionar Model1.`,B:`Crear una imagen de Model1.`,C:`Aplicar una etiqueta de confidencialidad (sensitivity label) a Model1.`,D:`Certificar Model1.`}},answer:`D`,alert:``,explanation:`La certificación es el nivel formal de aprobación (endorsement): solo los revisores autorizados definidos por el administrador de Fabric pueden certificar un elemento, e indica que el contenido cumple los estándares de calidad de la organización y es fiable y autoritativo. Los usuarios ven el distintivo Certified en Model1.`,incorrects_explanation:`• A: La promoción es una aprobación (endorsement) informal que puede aplicar cualquier propietario/colaborador del elemento; no da fe del cumplimiento de los estándares corporativos.
• B: Una imagen del modelo no desempeña ningún papel en la validación de la calidad de los datos.
• C: Las etiquetas de confidencialidad (sensitivity labels) clasifican y protegen los datos; no indican calidad ni cumplimiento de estándares.`,referencies:`Microsoft Learn – Endorse your content (https://learn.microsoft.com/en-us/fabric/fundamentals/endorsement-promote-certify)
Microsoft Learn – Endorsement overview (https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview)`},403:{question:`Tiene los resultados de Performance analyzer que se muestran en la siguiente ilustración. (Ilustración no disponible en el origen.)

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico. (Área de respuesta no disponible en el origen.)

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"El objeto visual (visual) que más tarda en cargarse":{1:`August 2024 Active User %`},"El objeto visual (visual) que espera más tiempo a que se completen otras operaciones":{1:`August 2024 Active User %`}}},answer:{"El objeto visual (visual) que más tarda en cargarse":`1`,"El objeto visual (visual) que espera más tiempo a que se completen otras operaciones":`1`},alert:`Las imágenes de la ilustración y del área de respuesta no se han conservado en el PDF; la respuesta se basa solo en la explicación original y no se ha podido verificar.`,explanation:`En Performance analyzer, Duration (ms) de cada objeto visual (visual) es su tiempo de carga total. Según la explicación original, "August 2024 Active User %" tiene la duración más alta (474 ms), por lo que es el objeto visual más lento.

La categoría Other mide el tiempo que un objeto visual pasa esperando a otras operaciones (por ejemplo, otros objetos visuales o procesamiento en segundo plano) antes de poder ejecutarse. El mismo objeto visual muestra el valor de Other más alto (286 ms), por lo que es el que más esperó.`,incorrects_explanation:``,referencies:`Microsoft Learn – Use Performance Analyzer to examine report element performance (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-performance-analyzer)`},404:{question:`Tiene una consulta que contiene datos de clientes en Power Query Editor, como se muestra en la siguiente ilustración. (Ilustración no disponible en el origen.)

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico. (Área de respuesta no disponible en el origen.)

NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"La columna que contiene valores repetidos":{1:`Customer Name`},"Para normalizar los números de teléfono a 10 dígitos (quitando los prefijos)":{1:`Extraer los últimos 12 caracteres (Extract > Last Characters) y, a continuación, quitar los caracteres que no sean dígitos`}}},answer:{"La columna que contiene valores repetidos":`1`,"Para normalizar los números de teléfono a 10 dígitos (quitando los prefijos)":`1`},alert:`Las imágenes de la ilustración y del área de respuesta no se han conservado en el PDF; la respuesta se basa solo en la explicación original y no se ha podido verificar.`,explanation:`En el perfil de la columna, Customer Key y Customer ID muestran tantos valores distintos como filas (18,484), por lo que no tienen duplicados. Customer Name muestra menos valores distintos (18,400) que filas, por lo que algunos nombres se repiten.

Los números de teléfono aparecen en formatos como (11) 500 555-0169 y 717-555-0164. El número local con sus separadores (###-###-####) siempre ocupa los últimos 12 caracteres, por lo que Extract > Last Characters (Text.End) con 12 quita el prefijo de longitud variable. Dividir por ")" fallaría en los números sin prefijo.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)
Microsoft Learn – Text.End (https://learn.microsoft.com/en-us/powerquery-m/text-end)`},405:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) que contiene una tabla denominada Table1. Table1 se ejecuta en modo de almacenamiento (storage mode) Import. Debe actualizar el modelo para cambiar el modo de almacenamiento de Table1 a DirectQuery.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Eliminar Table1 y, a continuación, volver a agregar la tabla al modelo en modo de almacenamiento (storage mode) DirectQuery.`,B:`Desde Power Query Editor, duplicar la consulta de Table1.`,C:`Desde Model view, cambiar el modo de almacenamiento (storage mode) de Table1 a DirectQuery.`,D:`Agregar una tabla de agregación (aggregation) al modelo.`}},answer:`A`,alert:`El original indicaba C (cambiar el modo en Model view). Power BI Desktop no permite cambiar una tabla de Import a DirectQuery (solo de DirectQuery a Import); la tabla se debe eliminar y volver a agregar en modo DirectQuery (A).`,explanation:`Power BI Desktop permite cambiar una tabla de DirectQuery (o Dual) a Import, pero no se admite cambiar de Import a DirectQuery: una vez que una tabla está en modo Import, la lista Storage mode no permite volver atrás. Para tener Table1 en DirectQuery, debe quitarla y volver a agregarla (conectarse al origen) eligiendo DirectQuery.`,incorrects_explanation:`• B: Duplicar la consulta crea otra tabla Import; no cambia el modo de almacenamiento (storage mode) de Table1.
• C: No se admite cambiar una tabla de Import a DirectQuery en Model view (el cambio es irreversible solo en el otro sentido).
• D: Las tablas de agregación (aggregation) aceleran las tablas DirectQuery; no cambian el modo de almacenamiento de Table1.`,referencies:`Microsoft Learn – Manage storage mode in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode)`},406:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) que contiene una tabla. Debe crear una página de informe de Power BI que contenga dos objetos visuales (visuals) que cumplan los siguientes requisitos:

• Visual 1: Mostrar la distribución de datos jerárquicos.
• Visual 2: Buscar y, a continuación, filtrar por valores.

¿Qué tipo debe elegir para cada objeto visual? Para responder, arrastre los tipos de objeto visual adecuados a los objetos visuales correctos. Cada tipo de objeto visual puede usarse una vez, más de una vez o ninguna. Es posible que deba arrastrar la barra divisoria entre los paneles o desplazarse para ver el contenido.

NOTA: Cada selección correcta vale un punto.`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-406.png`,answers:{1:`Medidor (gauge)`,2:`Segmentación de datos (slicer)`,3:`Narración inteligente (smart narrative)`,4:`Tabla`,5:`Gráfico de rectángulos (treemap)`}},answer:{"Visual 1":`5`,"Visual 2":`2`},alert:``,explanation:`Un gráfico de rectángulos (treemap) muestra datos jerárquicos como rectángulos anidados cuyo tamaño es proporcional al valor, lo que lo hace adecuado para mostrar cómo se distribuye un total entre los niveles de la jerarquía (hierarchy).

Una segmentación de datos (slicer) filtra los demás objetos visuales (visuals) de la página y, en las segmentaciones de lista/lista desplegable, incluye un cuadro de búsqueda para encontrar valores antes de seleccionarlos.`,incorrects_explanation:``,referencies:`Microsoft Learn – Create treemaps in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-treemaps)
Microsoft Learn – Slicers in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-slicers)`},407:{question:`Está creando un informe de Power BI que contendrá varios objetos visuales (visuals). Debe asegurarse de que el informe sea accesible para los usuarios que usan un lector de pantalla.

¿Qué dos configuraciones debe realizar? Cada respuesta correcta presenta parte de la solución. NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`texto alternativo (alt text) para cada objeto visual (visual)`,B:`fuentes coherentes para cada objeto visual (visual)`,C:`colores coherentes para cada objeto visual (visual)`,D:`el orden de tabulación (tab order) de cada página`,E:`Play Axis para cada página`}},answer:[`A`,`D`],alert:``,explanation:`Los lectores de pantalla no pueden interpretar gráficos ni imágenes, por lo que leen en voz alta el texto alternativo (alt text) de cada objeto visual (visual). Agregar texto alternativo significativo describe el contenido y el propósito de cada objeto visual.

Los usuarios de lectores de pantalla navegan con el teclado. Establecer un orden de tabulación (tab order) lógico en cada página (panel Selection > Tab order) hace que la navegación con el teclado siga la forma en que se lee visualmente la página.`,incorrects_explanation:`• B: Las fuentes coherentes mejoran la legibilidad para los usuarios con baja visión, pero no influyen en lo que anuncia un lector de pantalla.
• C: Los colores coherentes ayudan a los usuarios con deficiencias en la visión de los colores; los lectores de pantalla no transmiten el color.
• E: Play Axis es un objeto visual (visual) personalizado para animación, no un ajuste de accesibilidad.`,referencies:`Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports)
Microsoft Learn – Consume Power BI reports by using accessibility features (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-consuming-tools)`},408:{question:`Usa Power BI Desktop para crear un informe denominado RPT1 que carga datos de un archivo de Microsoft Excel denominado File1. File1 se encuentra en un recurso compartido de red.

File1 se mueve a otra carpeta. Al abrir RPT1 en Power BI Desktop, descubre que el informe muestra datos obsoletos.

Debe asegurarse de que los datos de File1 se actualicen correctamente. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Modificar los permisos de RPT1.`,B:`Exportar un archivo PBIDS.`,C:`Borrar los permisos de File1.`,D:`Cambiar el origen de datos (data source).`}},answer:`D`,alert:``,explanation:`RPT1 almacena la ruta completa de File1. Después de mover el archivo, esa ruta ya no es válida, por lo que la actualización (refresh) falla y el informe sigue mostrando los últimos datos cargados correctamente.

Use Transform data > Data source settings > Change Source (o edite el paso Source en Power Query) para que la consulta apunte a la nueva ubicación de File1.`,incorrects_explanation:`• A: Los permisos del archivo del informe controlan quién puede abrirlo, no de dónde obtiene sus datos.
• B: Un archivo PBIDS es un acceso directo (shortcut) de conexión para crear informes nuevos; no corrige la conexión del informe existente.
• C: Borrar los permisos quita las credenciales almacenadas; el problema es la ruta, no la autenticación.`,referencies:`Microsoft Learn – Data sources in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-sources)
Microsoft Learn – Power BI Desktop data source settings (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-source-settings)`},409:{question:`Tiene un informe de Power BI. El informe contiene una sola página que usa el tema (theme) predeterminado.

Debe configurar la página del informe para que coincida con el formato que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-409.png

¿Qué debe cambiar en la página del informe?`,options:{type:`single`,answers:{A:`solo el color del papel tapiz (wallpaper)`,B:`solo el color de fondo del lienzo (canvas)`,C:`el color del papel tapiz (wallpaper) y el color de fondo del lienzo (canvas)`,D:`solo la imagen de fondo del lienzo (canvas)`}},answer:`A`,alert:`El original indicaba C (papel tapiz (wallpaper) y lienzo (canvas)) y describía un fondo gris oscuro con un lienzo blanco que no aparece en la ilustración: toda la página tiene un único color. Como con el tema (theme) predeterminado el fondo del lienzo tiene 100% de transparencia, solo es necesario cambiar el color del papel tapiz (A). Confianza media porque la imagen no muestra con claridad dónde termina el lienzo.`,explanation:`En la ilustración, toda la página, tanto el lienzo (canvas) como el área que lo rodea, tiene el mismo color morado claro sólido. No hay un área de lienzo blanca independiente.

Con el tema (theme) predeterminado, el fondo del lienzo está establecido en 100% de transparencia, por lo que el papel tapiz (wallpaper) (el área situada detrás y alrededor del lienzo) se ve a través del lienzo. Cambiar solo el color del papel tapiz da ese color a toda la página.

Cambiar solo el color de fondo del lienzo no tiene ningún efecto visible a menos que también reduzca su transparencia e, incluso entonces, el área que rodea el lienzo sigue siendo blanca.`,incorrects_explanation:`• B: El fondo predeterminado del lienzo (canvas) es totalmente transparente y no cubre el área que rodea el lienzo, por lo que cambiar solo su color no produciría la ilustración.
• C: Cambiar ambos ajustes es innecesario: la página muestra un color uniforme que el papel tapiz (wallpaper) produce por sí solo.
• D: La ilustración muestra un color sólido, no una imagen.`,referencies:`Microsoft Learn – Format report pages in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-format-report-page)`},410:{question:`Está creando un informe de Power BI que mostrará el número de empleados actuales a lo largo del tiempo. El informe usará el modo de almacenamiento (storage mode) Import para todas las tablas.

Los datos de empleo se importarán desde Azure SQL Database en una instantánea mensual. Los datos se almacenarán en una tabla denominada Headcount y contendrán lo siguiente:

• Una fila por empleado para cada mes en que el empleado esté contratado
• En cada fila, una clave de fecha que muestra el primer día del mes de cada instantánea

Tiene una tabla de fechas (date table) relacionada que contiene fechas de los años 2020 a 2030.

¿Cómo debe completar la medida (measure) DAX? Para responder, seleccione las opciones adecuadas en el área de respuesta.

Headcount =
Calculate [Box 1] [Box 2]`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-410.png`,answers:{"Box 1":{1:`(ApproximateDistinctCount('Headcount'[EmployeeKey]),`,2:`(CountRows('Headcount'),`,3:`(Max('Headcount'[EmployeeKey]),`,4:`(Sum('Headcount'[EmployeeKey]),`},"Box 2":{1:`FirstDate('Headcount'[DateKey]))`,2:`LastDate('Date'[Date]))`,3:`LastDate('Headcount'[DateKey]))`,4:`LastNonBlank('Date'[Date]))`}}},answer:{"Box 1":`2`,"Box 2":`3`},alert:``,explanation:`Headcount =
CALCULATE (
    COUNTROWS ( 'Headcount' ),
    LASTDATE ( 'Headcount'[DateKey] )
)

El número de empleados es una medida (measure) semiaditiva: para un trimestre o un año se quiere el número de empleados de la última instantánea del período, no la suma de todas las instantáneas mensuales. Como la tabla tiene una fila por empleado e instantánea, COUNTROWS proporciona el número de empleados una vez que la tabla se filtra a una única instantánea.

LASTDATE('Headcount'[DateKey]) devuelve la última fecha de instantánea que existe en el contexto de filtro (filter context) actual. LASTDATE('Date'[Date]) devolvería el último día natural del período (por ejemplo, el 31 de diciembre), para el que no existe ninguna instantánea, por lo que el resultado estaría en blanco. FIRSTDATE devolvería el número de empleados inicial y la opción LastNonBlank está incompleta (necesita un argumento de expresión).

ApproximateDistinctCount, MAX y SUM sobre EmployeeKey no cuentan correctamente las filas de empleados (SUM y MAX de una clave carecen de sentido).`,incorrects_explanation:``,referencies:`Microsoft Learn – LASTDATE function (DAX) (https://learn.microsoft.com/en-us/dax/lastdate-function-dax)
Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – COUNTROWS function (DAX) (https://learn.microsoft.com/en-us/dax/countrows-function-dax)`},411:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) que contiene las siguientes tablas.

image/PL-300/PL-300-options-411.png

Debe definir una relación de FactSales a DimProduct. La solución debe garantizar el rendimiento más rápido de las consultas DAX.

¿Qué cardinalidad debe usar?`,options:{type:`single`,answers:{A:`uno a uno (one-to-one)`,B:`varios a varios (many-to-many)`,C:`varios a uno (many-to-one)`,D:`uno a varios (one-to-many)`}},answer:`C`,alert:``,explanation:`Product ID es único en DimProduct, pero se repite en FactSales (el producto 1 aparece dos veces). De FactSales a DimProduct, la relación es de varios a uno (many-to-one) (*:1).

Una relación normal de varios a uno entre una tabla de hechos (fact table) y una tabla de dimensiones (dimension table) es el patrón estándar del esquema en estrella (star schema) y ofrece el mejor rendimiento de las consultas.`,incorrects_explanation:`• A: Product ID no es único en FactSales, por lo que uno a uno (one-to-one) no es posible.
• B: Varios a varios (many-to-many) solo es necesario cuando ninguna de las columnas es única, y crea relaciones limitadas con peor rendimiento.
• D: Uno a varios (one-to-many) describe la dirección de DimProduct a FactSales, no de FactSales a DimProduct.`,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},412:{question:`En Power Query Editor, tiene una consulta denominada Sales Data que contiene las siguientes columnas.

image/PL-300/PL-300-options-412.png

Debe crear dos consultas denominadas Product Dimension y Sales Fact basadas en la consulta Sales Data. La solución debe minimizar el esfuerzo de mantenimiento y el tamaño del modelo semántico (semantic model).

¿Qué dos acciones debe realizar? Cada respuesta correcta presenta parte de la solución. NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Deshabilitar la carga de la consulta Sales Fact.`,B:`Hacer referencia a la consulta Sales Data para crear las consultas nuevas.`,C:`Desactivar Include in report refresh en la consulta Sales Data.`,D:`Deshabilitar la carga de la consulta Sales Data.`,E:`Duplicar la consulta Sales Data para crear las consultas nuevas.`}},answer:[`B`,`D`],alert:``,explanation:`Hacer referencia a Sales Data crea Product Dimension y Sales Fact como consultas que parten del resultado de Sales Data. Los cambios en el origen o en los pasos compartidos se realizan una sola vez en Sales Data y se propagan a ambas consultas nuevas, lo que minimiza el mantenimiento.

Deshabilitar la carga de Sales Data la mantiene como consulta de almacenamiento provisional (staging): sigue disponible para las consultas que hacen referencia a ella, pero no se carga en el modelo, por lo que el modelo no almacena ninguna copia redundante de los datos.`,incorrects_explanation:`• A: Sales Fact es la tabla de hechos (fact table) que el informe necesita; se debe cargar.
• C: Desactivar Include in report refresh solo afecta a la actualización (refresh) de la propia tabla cargada de esa consulta; no reduce el tamaño del modelo como lo hace deshabilitar la carga.
• E: Las consultas duplicadas son copias independientes, por lo que cada cambio se debe repetir en cada una, lo que aumenta el mantenimiento.`,referencies:`Microsoft Learn – Referencing Power Query queries (https://learn.microsoft.com/en-us/power-bi/guidance/power-query-referenced-queries)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},413:{question:`Tiene un modelo de datos de Power BI que importa datos de una hoja de cálculo de Microsoft Excel. Usa Power Query para cargar una consulta que contiene columnas con el nombre cambiado y columnas personalizadas (custom columns).

Más tarde, intenta volver a cargar la consulta y recibe el siguiente mensaje de error:

Expression.Error: The column 'Category' of the table wasn't found.

¿Cuáles son dos posibles causas del error? Cada respuesta correcta presenta una solución completa. NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`La columna se quitó del archivo de origen.`,B:`Se cambió el tipo de datos de la columna.`,C:`El archivo ya no está en la ubicación especificada.`,D:`Se cambió el nombre de la columna en el archivo de origen.`}},answer:[`A`,`D`],alert:``,explanation:`Los pasos de Power Query hacen referencia a las columnas por su nombre. Si la columna Category se eliminó o se cambió de nombre en el archivo de Excel de origen, el paso que hace referencia a ella ya no puede encontrarla y genera un Expression.Error que indica que no se encontró la columna.

La solución es editar los pasos afectados (por ejemplo, Changed Type o Renamed Columns) en Power Query Editor para que coincidan con el nuevo esquema de origen.`,incorrects_explanation:`• B: Un cambio de tipo de datos en el origen no quita la columna; en el peor de los casos, produce errores de conversión en las celdas, no un error de columna no encontrada.
• C: Un archivo movido o que falta produce un DataSource.Error (no se pudo encontrar el archivo), no un error de nivel de columna.`,referencies:`Microsoft Learn – Dealing with errors in Power Query (https://learn.microsoft.com/en-us/power-query/dealing-with-errors)`},414:{question:`Tiene un informe de Power BI que contiene el objeto visual (visual) que se muestra en la siguiente ilustración.

[Ilustración no disponible en el PDF de origen: un gráfico de columnas agrupadas (clustered column chart) que compara Current Year y Plan por producto.]

Tiene previsto modificar el objeto visual cambiando el espaciado de las columnas y agregando etiquetas de cambio porcentual, como se muestra en la siguiente ilustración.

[Ilustración no disponible en el PDF de origen: las columnas de Current Year se superponen a las de Plan y cada producto muestra una etiqueta de variación porcentual, por ejemplo -9.1%.]

¿Qué debe hacer? Para responder, seleccione las opciones adecuadas en el área de respuesta. NOTA: Cada selección correcta vale un punto.

[Área de respuesta no disponible en el PDF de origen.]`,options:{type:`hotspot`,subtype:`table`,answers:{"Espaciado de las columnas":{1:`Ajustar la configuración Series overlap (Columns > Layout) del objeto visual (visual)`},"Etiquetas de cambio porcentual":{1:`Activar las etiquetas de datos (data labels) de una serie (por ejemplo, Plan) y establecer un valor de etiqueta personalizado que use una medida (measure) de cambio porcentual`}}},answer:{"Espaciado de las columnas":`1`,"Etiquetas de cambio porcentual":`1`},alert:`Las imágenes de la ilustración, el área de respuesta y la respuesta oficial no se pudieron extraer del PDF. La respuesta se ha reconstruido a partir de la explicación original (Series overlap + etiqueta personalizada con una medida (measure) de cambio en %); no se puede verificar el texto exacto de las opciones.`,explanation:`En el objeto visual (visual) de destino, la columna Current Year se superpone a la columna Plan de cada producto. En un gráfico de columnas agrupadas (clustered column chart), esto se controla con el ajuste Series overlap, que forma parte de las opciones de diseño/espaciado de columnas del objeto visual.

Las etiquetas (por ejemplo, -9.1%) no son los valores de ninguna de las series; son el cambio porcentual entre Current Year y Plan. Active las etiquetas de datos (data labels) de una serie y, en la configuración Value de la etiqueta de datos, use un campo de etiqueta personalizado que apunte a una medida (measure) que calcule el cambio porcentual.`,incorrects_explanation:``,referencies:`Microsoft Learn – Customize visualization titles, backgrounds, labels, and legends (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-customize-title-background-and-legend)
Microsoft Learn – Tips and tricks for formatting in reports (https://learn.microsoft.com/en-us/power-bi/visuals/service-tips-and-tricks-for-color-formatting)`},415:{question:`Debe crear una tabla de fechas (date table) en Power BI que contenga 10 años naturales completos, incluido el año actual.

¿Cómo debe completar la expresión DAX? Para responder, arrastre los valores adecuados a las ubicaciones correctas. Cada valor puede usarse una vez, más de una vez o ninguna. Es posible que deba arrastrar la barra divisoria entre los paneles o desplazarse para ver el contenido. NOTA: Cada selección correcta vale un punto.

Date =
var var1 = [Target 1] ( [Target 2] ())
return
[Target 3] (
    DATE(var1 -9, 01, 01),
    DATE(var1, 12, 31)
)`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-415.png`,answers:{1:`CALENDAR`,2:`CALENDARAUTO`,3:`DATE`,4:`EOMONTH`,5:`TODAY`,6:`YEAR`}},answer:{"Target 1":`6`,"Target 2":`5`,"Target 3":`1`},alert:`El original tenía TODAY en el primer cuadro y YEAR en el segundo, lo que daría TODAY(YEAR()) y contradice su propia explicación. El orden correcto según el área de respuesta es YEAR (exterior), TODAY (interior) y CALENDAR.`,explanation:`Date =
VAR var1 = YEAR ( TODAY () )
RETURN
    CALENDAR (
        DATE ( var1 - 9, 01, 01 ),
        DATE ( var1, 12, 31 )
    )

TODAY() devuelve la fecha actual y YEAR() extrae su año, por lo que var1 contiene el año actual como entero.

CALENDAR(start, end) devuelve una tabla de una sola columna denominada Date con un intervalo contiguo de fechas. Del 1 de enero de (año actual − 9) al 31 de diciembre del año actual se obtienen exactamente 10 años naturales completos.

CALENDARAUTO deriva su intervalo de las fechas del modelo y no acepta fechas de inicio y fin; EOMONTH y DATE no son necesarias en los cuadros vacíos.`,incorrects_explanation:``,referencies:`Microsoft Learn – CALENDAR function (DAX) (https://learn.microsoft.com/en-us/dax/calendar-function-dax)
Microsoft Learn – YEAR function (DAX) (https://learn.microsoft.com/en-us/dax/year-function-dax)
Microsoft Learn – TODAY function (DAX) (https://learn.microsoft.com/en-us/dax/today-function-dax)`},416:{question:`Publica un modelo semántico (semantic model) en el servicio Power BI. El modelo semántico contiene una conexión a una base de datos local de Microsoft SQL Server.

Intenta configurar una actualización programada (scheduled refresh), pero no puede seleccionar la puerta de enlace de datos local (on-premises data gateway) adecuada. Confirma lo siguiente con el administrador de la puerta de enlace:

• Tiene los permisos adecuados para usar la puerta de enlace.
• El origen de datos (data source) se creó en la puerta de enlace.
• La puerta de enlace tiene el estado Running.

¿Cuál es el motivo más probable de que la puerta de enlace no esté disponible?`,options:{type:`single`,answers:{A:`El nombre del servidor en el archivo PBIX no coincide con el nombre del origen de datos (data source) en la puerta de enlace (gateway).`,B:`La puerta de enlace de datos local (on-premises data gateway) no admite el tipo de origen de datos (data source).`,C:`El origen de datos (data source) está configurado para usar el inicio de sesión único (single sign-on, SSO).`,D:`Las credenciales del origen de datos (data source) no son válidas.`}},answer:`A`,alert:``,explanation:`El servicio Power BI asigna los orígenes de datos (data sources) de un modelo semántico (semantic model) a los orígenes de datos de la puerta de enlace (gateway) haciendo coincidir los detalles de conexión (nombres de servidor y de base de datos). Si el PBIX usa un nombre de servidor distinto (por ejemplo, una dirección IP, un FQDN o un alias) del definido en la puerta de enlace, no se encuentra ninguna coincidencia y no se puede seleccionar la puerta de enlace para ese modelo semántico.

Como los permisos, la definición del origen de datos y el estado de la puerta de enlace están confirmados, una discrepancia de nombres es la causa más probable.`,incorrects_explanation:`• B: La puerta de enlace de datos local (on-premises data gateway) admite SQL Server por completo.
• C: SSO es una opción de autenticación; no impide que la puerta de enlace se asigne al modelo semántico (semantic model).
• D: Las credenciales no válidas hacen que falle la conexión o la actualización (refresh); no ocultan la puerta de enlace en la lista de selección.`,referencies:`Microsoft Learn – Add or remove a gateway data source (https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-data-sources)
Microsoft Learn – Troubleshoot gateways - Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-onprem-tshoot)`},417:{question:`Tiene una consulta en Power Query Editor que contiene los siguientes datos.

image/PL-300/PL-300-options-417-1.png

Debe transformar los datos para que aparezcan como se muestra en la siguiente tabla.

image/PL-300/PL-300-options-417-2.png

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Convertir la columna Classes en una lista.`,B:`Anular la dinamización (unpivot) de la columna Classes.`,C:`Extraer el texto entre delimitadores (delimiters) en la columna Classes.`,D:`Dividir la columna Classes en filas mediante un delimitador (delimiter).`}},answer:`D`,alert:``,explanation:`Cada celda de Classes contiene una lista separada por comas (por ejemplo, "Biology, Chemistry, English, Calculus"). Split Column > By Delimiter con la coma como delimitador (delimiter) y la opción avanzada Split into Rows crea una fila por clase y repite StudentID y Student en cada fila, lo que da exactamente la tabla de destino.

Recorte el resultado (o use coma + espacio como delimitador) para quitar los espacios iniciales.`,incorrects_explanation:`• A: Convertir la columna en una lista produce un único valor de lista, no una tabla con una fila por clase.
• B: Anular la dinamización (unpivot) convierte varias columnas en filas; no divide los valores dentro de una sola columna.
• C: Extraer el texto entre delimitadores (delimiters) devuelve solo un valor por fila, no todas las clases.`,referencies:`Microsoft Learn – Split columns by delimiter (https://learn.microsoft.com/en-us/power-query/split-columns-delimiter)`},418:{question:`Tiene un informe de Power BI que se representará en una pantalla vertical. Debe maximizar la parte del área de la pantalla que usa el informe.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Desde Power BI Desktop, seleccionar Personalize visuals.`,B:`Desde el servicio Power BI, habilitar el panel Pages.`,C:`Desde el ajuste Canvas background de Power BI Desktop, configurar el ajuste Image fit.`,D:`Desde Canvas settings de Power BI Desktop, establecer un ancho y un alto personalizados.`}},answer:`D`,alert:``,explanation:`La página horizontal predeterminada de 16:9 deja grandes áreas vacías en una pantalla vertical. En Format page > Canvas settings, establezca Type en Custom y escriba un alto mayor que el ancho (por ejemplo, 1080 × 1920) para que la página coincida con la relación de aspecto de la pantalla vertical.`,incorrects_explanation:`• A: Personalize visuals permite a los consumidores cambiar los objetos visuales (visuals) para sí mismos; no cambia el tamaño de la página.
• B: El panel Pages sirve para la navegación y, de hecho, quita espacio de pantalla al informe.
• C: Image fit controla cómo una imagen de fondo rellena el lienzo (canvas), no las dimensiones del lienzo.`,referencies:`Microsoft Learn – Format report pages in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-format-report-page)`},419:{question:`Usa Power Query para importar dos tablas denominadas Order Header y Order Details desde una base de datos de Azure SQL. La tabla Order Header se relaciona con la tabla Order Details mediante una columna denominada Order ID en cada tabla.

Debe combinar las tablas en una única consulta que contenga las columnas únicas de cada tabla.

¿Qué debe seleccionar en Power Query Editor?`,options:{type:`single`,answers:{A:`Merge queries`,B:`Append queries`,C:`Combine files`}},answer:`A`,alert:``,explanation:`Merge queries realiza una combinación (join) entre dos tablas según los valores de columna coincidentes (aquí, Order ID). Después de expandir la tabla combinada, el resultado contiene las columnas de ambas tablas en una única consulta.`,incorrects_explanation:`• B: Append apila las filas de tablas con una estructura similar (como UNION); no combina columnas.
• C: Combine files consolida varios archivos con el mismo esquema (por ejemplo, de una carpeta); no se aplica a tablas de base de datos.`,referencies:`Microsoft Learn – Merge queries overview (https://learn.microsoft.com/en-us/power-query/merge-queries-overview)
Microsoft Learn – Append queries (https://learn.microsoft.com/en-us/power-query/append-queries)
Microsoft Learn – Combine files overview (https://learn.microsoft.com/en-us/power-query/combine-files-overview)`},420:{question:`Tiene un modelo de datos que contiene muchas expresiones DAX complejas. Las expresiones contienen referencias frecuentes a las funciones RELATED y RELATEDTABLE.

Debe recomendar una solución para minimizar el uso de las funciones RELATED y RELATEDTABLE. ¿Qué debe recomendar?`,options:{type:`single`,answers:{A:`Combinar (merge) tablas mediante Power Query.`,B:`Ocultar las columnas no usadas en el modelo.`,C:`Dividir el modelo en varios modelos.`,D:`Transponer (transpose).`}},answer:`A`,alert:``,explanation:`RELATED y RELATEDTABLE son necesarias para leer valores a través de relaciones. Su uso frecuente indica un modelo muy normalizado (de tipo copo de nieve (snowflake)). Combinar tablas relacionadas en Power Query desnormaliza el modelo, por lo que las columnas necesarias están en la misma tabla y DAX ya no tiene que recorrer relaciones.`,incorrects_explanation:`• B: Ocultar columnas solo cambia lo que ven los autores de informes; las relaciones se siguen teniendo que recorrer.
• C: Dividir el modelo agrega complejidad y no elimina la necesidad de estas funciones.
• D: Transponer intercambia filas y columnas y no tiene nada que ver con las relaciones.`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
Microsoft Learn – Merge queries overview (https://learn.microsoft.com/en-us/power-query/merge-queries-overview)
Microsoft Learn – RELATED function (DAX) (https://learn.microsoft.com/en-us/dax/related-function-dax)`},421:{question:`Crea un informe para analizar las transacciones de clientes de una base de datos que contiene las tablas que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-421.png

Importa las tablas. ¿Qué relación debe usar para vincular las tablas?`,options:{type:`single`,answers:{A:`uno a varios (one-to-many) de Customer a Transaction`,B:`uno a uno (one-to-one) entre Customer y Transaction`,C:`uno a varios (one-to-many) de Transaction a Customer`,D:`varios a varios (many-to-many) entre Customer y Transaction`}},answer:`A`,alert:``,explanation:`CustomerID es la clave principal de Customer (única) y una clave externa (foreign key) en Transaction (se repite una vez por transacción). Un cliente puede tener muchas transacciones y cada transacción pertenece a un cliente, por lo que la relación es de uno a varios (one-to-many) de Customer (dimensión) a Transaction (hechos).`,incorrects_explanation:`• B: Uno a uno (one-to-one) significaría que cada cliente tiene solo una transacción.
• C: Esto invierte la dirección: Transaction es el lado varios, no el lado uno.
• D: Varios a varios (many-to-many) solo es necesario cuando la clave no es única en ninguna de las tablas; CustomerID es única en Customer.`,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},422:{question:`Está creando un modelo de Microsoft Power BI que tiene dos tablas denominadas CityData y Sales.

CityData contiene solo los datos que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-422-1.png

Sales contiene solo los datos que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-422-2.png

Para cada una de las siguientes afirmaciones, seleccione Sí si la afirmación es verdadera. De lo contrario, seleccione No. NOTA: Cada selección correcta vale un punto.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-422-3.png`,answers:{1:`En la tabla Sales, puede escribir una expresión DAX que use la función RELATED() para obtener datos de la tabla CityData.`,2:`Una expresión DAX de Sales total = CALCULATE(SUM(Sales[Sales]), ALL(Sales)) producirá el valor correcto de ventas totales de cada estado, según el modelo de datos.`,3:`Una visualización de tabla que use CityData[State] y Sales[Sales] contendrá las ventas del estado de TX.`}},answer:{1:!1,2:!1,3:!1},alert:``,explanation:`State no es única en ninguna de las tablas (CA y WA se repiten en ambas), por lo que la única relación posible es de varios a varios (many-to-many). RELATED() requiere una relación normal en la que la otra tabla esté en el lado uno, por lo que no se puede usar. No.

ALL(Sales) quita todos los filtros de Sales, por lo que la medida (measure) siempre devuelve el total general (790) para cada estado en lugar del total de cada estado. No.

CityData no tiene ninguna fila TX. Una relación de varios a varios es una relación limitada, y las relaciones limitadas no agregan una fila en blanco para los valores sin coincidencia, por lo que las ventas de TX (400) no aparecen al agrupar por CityData[State]. No.`,incorrects_explanation:``,referencies:`Microsoft Learn – RELATED function (DAX) (https://learn.microsoft.com/en-us/dax/related-function-dax)
Microsoft Learn – ALL function (DAX) (https://learn.microsoft.com/en-us/dax/all-function-dax)
Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},423:{question:`Crea un informe sobre datos de inventario de almacenes. El conjunto de datos (dataset) tiene más de 10 millones de registros de productos de 200 almacenes de todo el mundo.

Tiene una tabla denominada Products que contiene las columnas que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-423-1.png

Los gerentes de almacén informan de que es difícil usar el informe porque este usa solo el nombre del producto en las tablas y los objetos visuales (visuals). El nombre del producto está contenido en la columna ProductDescription y siempre es el cuarto valor.

Debe modificar el informe para satisfacer el requisito de los gerentes de almacén de explorar los niveles de inventario en distintos niveles de la jerarquía (hierarchy) de productos. La solución debe minimizar el tamaño del modelo.

¿Qué tres acciones debe realizar en secuencia? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-423-2.png`,answers:{1:`Crear una jerarquía (hierarchy) de productos con Manufacturer, ProductSpecifications, ProductName, ProductSubcategory y ProductCategory.`,2:`Reemplazar el uso de ProductDescription en el informe por la jerarquía (hierarchy) de productos.`,3:`Transformar la columna ProductDescription para que contenga solo el texto entre el primer y el cuarto símbolo >.`,4:`Agregar la jerarquía (hierarchy) de productos como campo adicional en los objetos visuales (visuals) en los que se usa ProductDescription.`,5:`Agregar una columna denominada ProductName que contenga solo el texto entre el tercer y el cuarto símbolo > de la columna ProductDescription.`,6:`Agregar una columna denominada ProductName que contenga todo el texto posterior al tercer símbolo > de la columna ProductDescription.`,7:`Crear una jerarquía (hierarchy) de productos con ProductCategory, ProductSubcategory, Manufacturer, ProductName y ProductSpecifications.`}},answer:[`5`,`7`,`2`],alert:``,explanation:`ProductDescription tiene el patrón Category > Manufacturer > Subcategory > Name > Specifications, por lo que el nombre del producto (por ejemplo, "Super Carbon Bike") es el texto entre el tercer y el cuarto símbolo >. Extraerlo en una columna ProductName proporciona el nivel de jerarquía (hierarchy) que falta; tomar todo el texto posterior al tercer > también incluiría las especificaciones.

A continuación, cree una jerarquía ordenada del nivel más amplio al más detallado: ProductCategory, ProductSubcategory, Manufacturer, ProductName, ProductSpecifications. La otra opción de jerarquía tiene un orden sin sentido.

Por último, reemplace ProductDescription en los objetos visuales (visuals) por la jerarquía, para que los gerentes puedan explorar en profundidad (drill down). Reemplazarla (en lugar de agregar la jerarquía como campo adicional) permite quitar del modelo la columna ProductDescription, larga y de alta cardinalidad, lo que mantiene el modelo pequeño.`,incorrects_explanation:``,referencies:`Microsoft Learn – Text.BetweenDelimiters (https://learn.microsoft.com/en-us/powerquery-m/text-betweendelimiters)
Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},424:{question:`Está creando un modelo de datos importados de Microsoft Power BI para realizar un análisis de la cesta de la compra. El objetivo del análisis es identificar qué productos se suelen comprar juntos en la misma transacción entre territorios de ventas y dentro de ellos.

Importa una tabla de hechos (fact table) denominada Sales, como se muestra en la ilustración.

image/PL-300/PL-300-options-424-1.png

Las tablas de dimensiones (dimension tables) relacionadas se importan en el modelo.

Para cada una de las siguientes afirmaciones, seleccione Sí si la afirmación es verdadera. De lo contrario, seleccione No. NOTA: Cada selección correcta vale un punto.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-424-2.png`,answers:{1:`Las columnas SalesRowID y AuditID se pueden quitar del modelo sin obstaculizar los objetivos del análisis.`,2:`Tanto la columna OrderDateKey como la columna OrderDate son necesarias para realizar el análisis de la cesta de la compra.`,3:`La columna TaxAmt debe conservar el número actual de posiciones decimales para realizar el análisis de la cesta de la compra.`}},answer:{1:!0,2:!1,3:!1},alert:``,explanation:`El análisis de la cesta de la compra necesita el pedido (SalesOrderNumber), el producto (ProductKey) y el territorio (SalesTerritoryKey). SalesRowID es un identificador de fila único del sistema de origen y AuditID hace un seguimiento del proceso de carga; ninguna de las dos es necesaria, y quitar estas columnas de alta cardinalidad reduce el tamaño del modelo. Sí.

OrderDateKey y OrderDate contienen la misma información de fecha; las fechas no son necesarias en absoluto para el análisis de la cesta de la compra y, si lo fueran, bastaría con una columna (OrderDateKey para relacionarla con la dimensión de fecha). No.

TaxAmt es irrelevante para saber qué productos se compran juntos, por lo que se puede reducir su precisión o quitar la columna. No.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},425:{question:`Importa un conjunto de datos (dataset) grande en Power Query Editor. Debe identificar si una columna contiene solo valores únicos.

¿Qué dos opciones de Data Preview puede usar? Cada respuesta correcta presenta una solución completa. NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Show whitespace`,B:`Column distribution`,C:`Column profile`,D:`Column quality`,E:`Monospaced`}},answer:[`B`,`C`],alert:``,explanation:`Column distribution muestra, debajo de cada encabezado de columna, el número de valores distintos y únicos. Si ambos son iguales al recuento de filas, todos los valores son únicos.

Column profile muestra un panel de estadísticas de la columna seleccionada que incluye los valores Count, Distinct y Unique, por lo que puede compararlos directamente.

Recuerde que, de forma predeterminada, la generación de perfiles usa solo las primeras 1,000 filas; para un conjunto de datos (dataset) grande, cambie a Column profiling based on entire data set para estar seguro.`,incorrects_explanation:`• A: Show whitespace solo muestra los espacios y saltos de línea de las celdas.
• D: Column quality muestra los porcentajes de valores válidos, de error y vacíos, no los recuentos de valores distintos o únicos.
• E: Monospaced solo cambia la fuente de la vista previa.`,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},426:{question:`Tiene un conjunto de datos (dataset) grande que contiene más de 1 millón de filas. La tabla tiene una columna de fecha y hora denominada Date.

Debe reducir el tamaño del modelo de datos. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Redondear la hora de la columna Date a startOfHour.`,B:`Cambiar el tipo de datos de la columna Date a Text.`,C:`Recortar la columna Date.`,D:`Dividir la columna Date en dos columnas, una que contenga solo la hora y otra que contenga solo la fecha.`}},answer:`D`,alert:``,explanation:`Una columna de fecha y hora tiene una cardinalidad muy alta porque casi todas las combinaciones de fecha y hora son únicas, y VertiPaq comprime mal las columnas de alta cardinalidad.

Dividirla en una columna de fecha (como máximo 365 valores por año) y una columna de hora (como máximo 86,400 valores con precisión de segundos) crea dos columnas de baja cardinalidad que se comprimen mucho mejor, lo que reduce el tamaño del modelo. La columna de fecha también se puede relacionar con una tabla de fechas (date table).`,incorrects_explanation:`• A: Redondear a la hora reduce la precisión y cambia los datos; además, mantiene una columna combinada de fecha y hora con mayor cardinalidad que la división.
• B: Las columnas de texto usan codificación hash y suelen ser más grandes que las columnas de fecha/hora.
• C: Recortar quita los espacios iniciales y finales del texto; no se aplica a valores de fecha y hora.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},427:{question:`Tiene una lista de clientes potenciales que contiene 1,500 filas de datos. La lista contiene los siguientes campos:

• First name
• Last name
• Email address
• State/Region
• Phone number

Importa la lista en Power Query Editor. Debe asegurarse de que la lista contenga registros de cada State/Region a la que quiere dirigir una campaña de marketing.

¿Qué dos acciones debe realizar? Cada respuesta correcta presenta parte de la solución. NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Abrir Advanced Editor.`,B:`Seleccionar Column quality.`,C:`Habilitar Column profiling based on entire dataset.`,D:`Seleccionar Column distribution.`,E:`Seleccionar Column profile.`}},answer:[`C`,`E`],alert:``,explanation:`De forma predeterminada, la generación de perfiles de datos (data profiling) evalúa solo las primeras 1,000 filas. La lista tiene 1,500 filas, por lo que debe cambiar a Column profiling based on entire data set (en la barra de estado) para ver todos los valores de State/Region.

Column profile muestra entonces la distribución de valores de la columna State/Region seleccionada, con cada valor y su recuento, por lo que puede verificar que todos los estados o regiones de destino están presentes.`,incorrects_explanation:`• A: Advanced Editor muestra el código M de la consulta, no un perfil de los datos.
• B: Column quality muestra solo los porcentajes de valores válidos, de error y vacíos.
• D: Column distribution muestra solo un pequeño histograma (histogram) con los recuentos de valores distintos y únicos debajo del encabezado; no enumera los valores para su verificación.`,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},428:{question:`Tiene las tres versiones siguientes de una base de datos de Azure SQL:

• Prueba
• Producción
• Desarrollo

Tiene un conjunto de datos (dataset) que usa la base de datos de desarrollo como origen de datos (data source).

Debe configurar el conjunto de datos para poder cambiar fácilmente el origen de datos entre los servidores de base de datos de desarrollo, prueba y producción desde powerbi.com.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Crear un archivo JSON que contenga los nombres de los servidores de base de datos. Importar el archivo JSON en el conjunto de datos (dataset).`,B:`Crear un parámetro y actualizar las consultas para que usen el parámetro.`,C:`Crear una consulta para cada servidor de base de datos y ocultar las tablas de desarrollo.`,D:`Establecer el nivel de privacidad (privacy level) del origen de datos (data source) en Organizational y usar la función ReplaceValue de Power Query M.`}},answer:`B`,alert:``,explanation:`Cree un parámetro de Power Query (por ejemplo, ServerName) y úselo en el paso Source de cada consulta, por ejemplo, Sql.Database(ServerName, "DatabaseName").

Después de publicar, el valor del parámetro se puede cambiar en la configuración del modelo semántico (semantic model) (Parameters) en el servicio Power BI, o con reglas de parámetros (parameter rules) de canalización de implementación (deployment pipeline), por lo que el origen se puede cambiar entre desarrollo, prueba y producción sin editar el PBIX.`,incorrects_explanation:`• A: Importar un archivo JSON agrega otro origen de datos (data source) y no proporciona una forma de cambiar la conexión desde el servicio.
• C: Una consulta por servidor carga tres copias de los datos y aumenta el tamaño del modelo y el tiempo de actualización (refresh).
• D: Los niveles de privacidad (privacy levels) controlan el aislamiento de datos entre orígenes, y Table.ReplaceValue cambia los valores de las celdas, no la conexión.`,referencies:`Microsoft Learn – Using parameters in Power Query (https://learn.microsoft.com/en-us/power-query/power-query-query-parameters)
Microsoft Learn – Create deployment rules (https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/create-rules)`},429:{question:`Usa un objeto visual (visual) de R para generar un mapa de 500,000 clientes. Incluye los valores de CustomerID, Latitude y Longitude en los campos que se envían al objeto visual. Cada id. de cliente es único.

En powerbi.com, cuando los usuarios cargan el objeto visual, solo ven algunos de los clientes.

¿Cuál es la causa del problema?`,options:{type:`single`,answers:{A:`El objeto visual (visual) se creó con una versión diferente de R.`,B:`Los datos proceden de un origen de Microsoft SQL Server.`,C:`Los datos están desduplicados.`,D:`Se enviaron demasiados registros al objeto visual (visual).`}},answer:`D`,alert:``,explanation:`Los objetos visuales (visuals) de R están limitados a 150,000 filas de datos de entrada. Cuando se seleccionan más filas, solo se usan las primeras 150,000 filas y se muestra un mensaje en la imagen. Con 500,000 clientes, la mayoría queda fuera.`,incorrects_explanation:`• A: Una discrepancia en la versión de R provocaría un error de script, no un resultado parcial.
• B: El límite de filas se aplica independientemente del origen de datos (data source).
• C: Power BI sí quita las filas duplicadas que se envían a un objeto visual (visual) de R, pero cada CustomerID es único, por lo que la desduplicación no quita nada en este caso.`,referencies:`Microsoft Learn – Create Power BI visuals by using R (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-r-visuals)`},430:{question:`Tiene un panel (dashboard) que contiene iconos (tiles) anclados desde un único informe, como se muestra en la ilustración Original Dashboard.

image/PL-300/PL-300-options-430-1.png

Debe modificar el panel para que aparezca como se muestra en la ilustración Modified Dashboard.

image/PL-300/PL-300-options-430-2.png

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Editar los detalles de cada icono (tile).`,B:`Cambiar el tema (theme) del informe.`,C:`Cambiar el tema (theme) del panel (dashboard).`,D:`Crear un archivo CSS personalizado.`}},answer:`C`,alert:``,explanation:`El panel (dashboard) modificado tiene fondo oscuro, iconos (tiles) oscuros, texto claro y una paleta de colores diferente para todos los iconos. Los temas (themes) de panel del servicio Power BI (Edit > Dashboard theme) aplican un cambio de este tipo a todo el panel a la vez, mediante un tema integrado como Dark o un tema JSON personalizado.`,incorrects_explanation:`• A: Los detalles del icono (tile) solo cambian el título, el subtítulo, el vínculo personalizado y metadatos similares, no los colores.
• B: Un tema (theme) de informe cambia el informe; no cambia el fondo del panel (dashboard), y los iconos anclados tendrían que volver a anclarse.
• D: Power BI no admite CSS personalizado para los paneles (dashboards).`,referencies:`Microsoft Learn – Use dashboard themes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-themes)`},431:{question:`Crea un conjunto de datos (dataset) cuyo origen son docenas de archivos planos en Azure Blob storage. El conjunto de datos usa la actualización incremental (incremental refresh).

Desde powerbi.com, implementa el conjunto de datos y varios informes relacionados en una capacidad (capacity) de Microsoft Power BI Premium.

Descubre que la actualización del conjunto de datos produce un error después de quedarse sin recursos.

¿Cuál es una posible causa del problema?`,options:{type:`single`,answers:{A:`No se está produciendo el plegado de consultas (query folding).`,B:`Seleccionó Only refresh complete periods.`,C:`Cambió el tipo de datos de la columna que se usa para particionar (partition) los datos.`,D:`Falta un filtro en el informe.`}},answer:`A`,alert:``,explanation:`La actualización incremental (incremental refresh) depende de que el filtro RangeStart/RangeEnd se pliegue al origen para que cada partición (partition) lea solo sus propios datos.

Los archivos planos de Azure Blob storage no admiten el plegado de consultas (query folding). Power BI debe leer todos los archivos para cada partición y después aplicar el filtro localmente, lo que puede agotar la memoria y los recursos de la capacidad (capacity) y hacer que la actualización produzca un error.`,incorrects_explanation:`• B: Only refresh complete periods solo excluye el período actual incompleto; no aumenta el uso de recursos.
• C: Un cambio de tipo de datos produciría un error de tipo de datos o de conversión, no un error por agotamiento de recursos.
• D: Los filtros del informe afectan a las consultas de los objetos visuales (visuals), no a la actualización (refresh) del conjunto de datos (dataset).`,referencies:`Microsoft Learn – Incremental refresh and real-time data for semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview)
Microsoft Learn – Troubleshoot incremental refresh and real-time data (https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-troubleshoot)`},432:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de este escenario, NO podrá volver a ella. Por lo tanto, estas preguntas no aparecerán en la pantalla de revisión.

Tiene varios informes y paneles (dashboards) en un área de trabajo (workspace). Debe conceder a todos los usuarios de la organización acceso de lectura a un panel (dashboard) y a varios informes.

Solución: Publica una aplicación (app) para toda la organización.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`Una aplicación (app) del área de trabajo (workspace) empaqueta los paneles (dashboards) e informes seleccionados para su distribución. Al publicar o actualizar la aplicación, puede conceder acceso a toda la organización. Los usuarios de la aplicación obtienen acceso de solo lectura al contenido incluido, lo que cumple el objetivo.`,incorrects_explanation:`• B: Publicar una aplicación (app) para toda la organización es la forma integrada de dar a todos acceso de lectura a un conjunto de paneles (dashboards) e informes.`,referencies:`Microsoft Learn – Publish an app in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps)
Microsoft Learn – Ways to share your work in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-how-to-collaborate-distribute-dashboards-reports)`},433:{question:`Tiene dos tablas denominadas Customers e Invoice en un modelo de Power BI.

La tabla Customers contiene los siguientes campos:

• CustomerID
• Customer City
• Customer State
• Customer Name
• Customer Address 1
• Customer Address 2
• Customer Postal Code

La tabla Invoice contiene los siguientes campos:

• Order ID
• Invoice ID
• Invoice Date
• Customer ID
• Total Amount
• Total Item Count

La tabla Customers está relacionada con la tabla Invoice mediante las columnas Customer ID. Un cliente puede tener muchas facturas en un mismo mes.

El modelo de Power BI debe proporcionar la siguiente información:

• El número de clientes a los que se facturó en cada estado el mes pasado
• El importe medio de factura por cliente en cada código postal

Debe definir la relación de la tabla Customers a la tabla Invoice. La solución debe optimizar el rendimiento de las consultas.

¿Qué debe configurar? Para responder, seleccione las opciones adecuadas en el área de respuesta. NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-433.png`,answers:{Cardinalidad:{1:`Varios a varios (many-to-many)`,2:`Varios a uno (many-to-one)`,3:`Uno a varios (one-to-many)`,4:`Uno a uno (one-to-one)`},"Dirección del filtro cruzado (cross-filter direction)":{1:`Both`,2:`Single`}}},answer:{Cardinalidad:`3`,"Dirección del filtro cruzado (cross-filter direction)":`2`},alert:``,explanation:`CustomerID es único en Customers y se repite en Invoice, por lo que la cardinalidad de Customers a Invoice es de uno a varios (one-to-many).

Ambos requisitos filtran las facturas por atributos del cliente (estado, código postal), por lo que los filtros solo necesitan fluir de Customers a Invoice. Una dirección del filtro cruzado (cross-filter direction) Single es suficiente, y Microsoft recomienda Single siempre que sea posible porque el filtrado bidireccional (bidirectional) puede perjudicar el rendimiento. El recuento de clientes facturados puede hacerse con DISTINCTCOUNT(Invoice[Customer ID]) sin filtrado bidireccional.`,incorrects_explanation:``,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Bi-directional relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering)`},434:{question:`Tiene varios paneles (dashboards). Debe asegurarse de que, cuando los usuarios examinen los paneles disponibles en powerbi.com, puedan ver qué paneles contienen información de identificación personal (PII).

La solución debe minimizar el esfuerzo de configuración y el impacto en el diseño del panel (dashboard). ¿Qué debe usar?`,options:{type:`single`,answers:{A:`comentarios`,B:`iconos (tiles)`,C:`Etiquetas de confidencialidad (sensitivity labels) de Microsoft Information Protection`,D:`Grupos de Active Directory`}},answer:`C`,alert:``,explanation:`Las etiquetas de confidencialidad (sensitivity labels) (Microsoft Purview Information Protection, antes MIP) clasifican el contenido de Power BI. La etiqueta se muestra junto al nombre del elemento en las vistas de lista del área de trabajo (workspace) y en otras vistas, por lo que los usuarios pueden ver qué paneles (dashboards) contienen PII mientras los examinan. Aplicar una etiqueta no cambia el diseño del panel (dashboard).`,incorrects_explanation:`• A: Los comentarios sirven para conversar dentro de un panel (dashboard) y no son visibles en la lista de paneles (dashboards).
• B: Agregar un icono (tile) de advertencia cambia el diseño del panel y no es visible al examinar la lista.
• D: Los grupos controlan quién tiene acceso, no cómo se clasifica o etiqueta el contenido.`,referencies:`Microsoft Learn – Sensitivity labels in Power BI (https://learn.microsoft.com/en-us/power-bi/enterprise/service-security-sensitivity-label-overview)
Microsoft Learn – How to apply sensitivity labels in Power BI (https://learn.microsoft.com/en-us/power-bi/enterprise/service-security-apply-data-sensitivity-labels)`},435:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de este escenario, NO podrá volver a ella. Por lo tanto, estas preguntas no aparecerán en la pantalla de revisión.

Tiene un gráfico de barras agrupadas (clustered bar chart) que contiene una medida (measure) denominada Salary como valor y un campo denominado Employee como eje. Salary está presente en los datos como un importe numérico que representa dólares estadounidenses.

Debe crear una línea de referencia (reference line) para mostrar qué empleados están por encima de la mediana salarial.

Solución: Crea una línea de mediana mediante la medida Salary.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`El panel Analytics de un gráfico de barras agrupadas (clustered bar chart) admite una línea Median. Si se agrega sobre la medida (measure) Salary, se calcula a partir de los salarios de todos los empleados del eje, por lo que cada barra que sobrepasa la línea pertenece a un empleado con un salario superior a la mediana.`,incorrects_explanation:`• B: Una línea de mediana sobre la medida (measure) Salary es exactamente la línea de referencia (reference line) requerida; no se necesita DAX ni ninguna otra solución alternativa.`,referencies:`Microsoft Learn – Use the Analytics pane in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-analytics-pane)`},436:{question:`Tiene el modelo de datos de Power BI que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-436-1.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico. NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-436-2.png`,answers:{"Cuando se agrega un objeto visual (visual) de tabla a una página del informe en blanco y se rellena con el campo StoreID de la tabla Sales, se muestra [opción].":{1:`recuento distinto de los valores de StoreID`,2:`lista de todos los valores de StoreID`,3:`lista de los valores distintos de StoreID`,4:`suma de los valores de StoreID`},"Agregar un filtro de página Sales[StoreID] = 1 filtrará los valores que se muestran en la página procedentes de [opción].":{1:`todas las tablas relacionadas con la tabla Sales`,2:`solo la tabla Sales`,3:`solo la tabla Store`,4:`la tabla Sales y la tabla Customer`}}},answer:{"Cuando se agrega un objeto visual (visual) de tabla a una página del informe en blanco y se rellena con el campo StoreID de la tabla Sales, se muestra [opción].":`4`,"Agregar un filtro de página Sales[StoreID] = 1 filtrará los valores que se muestran en la página procedentes de [opción].":`2`},alert:`El original indicaba 'lista de los valores distintos de StoreID' para el primer cuadro. StoreID es de tipo Whole number y, de forma predeterminada, Power BI le aplica el resumen Sum, por lo que la tabla muestra la suma de los valores. El segundo cuadro (solo la tabla Sales) es correcto.`,explanation:`La ilustración muestra que StoreID tiene el tipo de datos Whole number. En Power BI, las columnas numéricas obtienen un resumen predeterminado de Sum, a menos que el modelador cambie la propiedad Summarize by a Don't summarize. Cuando un campo de este tipo se coloca solo en un objeto visual (visual) de tabla, el objeto visual muestra un único valor agregado (la suma de todos los valores de StoreID), no una lista de id. Por eso las columnas de id. suelen establecerse en Don't summarize.

Todas las relaciones con Sales son de uno a varios (one-to-many) con una única dirección del filtro cruzado (cross-filter direction) (de las tablas de dimensiones (dimension tables) en el lado uno a Sales en el lado varios). Por lo tanto, un filtro aplicado a Sales[StoreID] filtra solo la tabla Sales; no se propaga de vuelta a Store, Product, Calendar o Customer.`,incorrects_explanation:``,referencies:`Microsoft Learn – Work with aggregates (sum, average, and so on) in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/service-aggregates)
Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},437:{question:`Está mejorando un modelo de Power BI que tiene cálculos DAX. Debe crear una medida (measure) que devuelva las ventas totales del año hasta la fecha desde la misma fecha del año natural anterior.

¿Qué funciones DAX debe usar? Para responder, seleccione las opciones adecuadas en el área de respuesta. NOTA: Cada selección correcta vale un punto.

Sales PYTD =
VAR startyear =
    STARTOFYEAR ( PREVIOUSYEAR ( 'Date'[Date] ) )
VAR enddate =
    LASTDATE ( Sales[Date] ) - 365
RETURN
    [Box 1] ( Sales[Sales] ),
    [Box 2] ( 'Calendar'[Date], startyear, enddate )
)`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-437.png`,answers:{"Box 1":{1:`CALCULATE (`,2:`DATESBETWEEN (`,3:`SAMEPERIODLASTYEAR (`,4:`SUM (`},"Box 2":{1:`CALCULATE`,2:`DATESBETWEEN`,3:`SAMEPERIODLASTYEAR`,4:`SUM`}}},answer:{"Box 1":`1`,"Box 2":`2`},alert:``,explanation:`CALCULATE evalúa SUM(Sales[Sales]) en un contexto de filtro (filter context) modificado. DATESBETWEEN devuelve una tabla de fechas entre startyear (el primer día del año anterior) y enddate (la última fecha de ventas menos 365 días), y esa tabla se usa como argumento de filtro de CALCULATE.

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

SAMEPERIODLASTYEAR solo acepta una columna de fechas (no puede recibir fechas de inicio y fin), y SUM no puede modificar el contexto de filtro.`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – DATESBETWEEN function (DAX) (https://learn.microsoft.com/en-us/dax/datesbetween-function-dax)`},438:{question:`Debe diseñar el modelo de datos para cumplir los requisitos del informe. ¿Qué debe hacer en Power BI Desktop?`,options:{type:`single`,answers:{A:`Desde Power Query, agregar columnas a la tabla Orders para calcular el trimestre natural y el mes natural de la columna OrderDate.`,B:`Desde Power BI Desktop, usar la opción Auto date/time al crear los informes.`,C:`Desde Power Query, agregar una tabla de fechas (date table). Crear una relación activa con la columna OrderDate de la tabla Orders y una relación inactiva (inactive relationship) con la columna ShippedDate de la tabla Orders.`,D:`Desde Power Query, usar una expresión DAX para agregar columnas a la tabla Orders que calculen el trimestre natural de la columna OrderDate, el mes natural de la columna OrderDate, el trimestre natural de la columna ShippedDate y el mes natural de la columna ShippedDate.`}},answer:`C`,alert:``,explanation:`Cuando una tabla de hechos (fact table) tiene varias columnas de fecha (OrderDate y ShippedDate), el diseño recomendado es una tabla de fechas (date table) dedicada relacionada con la tabla de hechos. Solo puede haber una relación activa entre dos tablas, por lo que OrderDate obtiene la relación activa y ShippedDate una inactiva. Las medidas (measures) que deben analizar por fecha de envío activan la relación inactiva (inactive relationship) con USERELATIONSHIP dentro de CALCULATE.`,incorrects_explanation:`• A: Agrega atributos de fecha a la tabla de hechos (fact table) y solo cubre OrderDate; no permite el análisis por ShippedDate y no es una dimensión de fechas reutilizable.
• B: Auto date/time crea una tabla de fechas (date table) oculta por cada columna de fecha, sobredimensiona el modelo y no proporciona una dimensión de fechas compartida.
• D: Power Query usa M, no DAX, y agregar columnas de fecha redundantes a la tabla de hechos es una práctica de modelado deficiente.`,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Date tables guidance for Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables)
Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/en-us/dax/userelationship-function-dax)`},439:{question:`Está creando un informe de Power BI para analizar segmentos de clientes. Debe identificar segmentos de clientes de forma dinámica según Bounce Rate en dimensiones como el origen, la geografía y los datos demográficos. La solución debe minimizar el esfuerzo de análisis.

¿Qué tipo de visualización debe usar?`,options:{type:`single`,answers:{A:`árbol de descomposición (decomposition tree)`,B:`gráfico de embudo (funnel chart)`,C:`Q&A`,D:`elementos influyentes clave (key influencers)`}},answer:`D`,alert:``,explanation:`El objeto visual (visual) de elementos influyentes clave (key influencers) es un objeto visual de IA que analiza automáticamente los factores que impulsan una métrica. Su pestaña Top segments encuentra las combinaciones de valores de dimensión (segmentos) en las que la métrica de interés, como Bounce Rate, es más alta o más baja, por lo que los usuarios obtienen segmentos sin exploración manual.`,incorrects_explanation:`• A: El árbol de descomposición (decomposition tree) es principalmente una herramienta ad hoc de exploración en profundidad (drill-down) paso a paso; requiere más exploración manual.
• B: Un gráfico de embudo (funnel chart) muestra las fases (stages) secuenciales de un proceso, no los factores ni los segmentos de una métrica.
• C: Q&A requiere que los usuarios sepan qué pregunta hacer; no muestra automáticamente los segmentos significativos.`,referencies:`Microsoft Learn – Create key influencers visualizations (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-influencers)
Microsoft Learn – Create and view decomposition tree visuals in Power BI (https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-decomposition-tree)`},440:{question:`Tiene datos de ventas en un esquema en estrella (star schema) que contiene cuatro tablas denominadas Sales, Customer, Date y Product. La tabla Sales contiene las fechas de compra y de envío.

Con mayor frecuencia usará la fecha de compra para analizar los datos, pero analizará los datos por ambas fechas de forma independiente y conjunta.

Debe diseñar un conjunto de datos (dataset) importado que admita el análisis. La solución debe minimizar el tamaño del modelo y el número de consultas al origen de datos (data source).

¿Qué diseño de modelado de datos debe usar?`,options:{type:`single`,answers:{A:`Usar la funcionalidad Auto Date/Time de Microsoft Power BI y NO importar la tabla Date.`,B:`Duplicar la consulta Date en Power Query y crear relaciones activas entre Sales y ambas tablas Date en la vista de modelado.`,C:`En la tabla Date, usar una consulta de referencia en Power Query y crear relaciones activas entre Sales y ambas tablas Date en la vista de modelado.`,D:`Importar la tabla Date dos veces en Power Query y crear relaciones activas entre Sales y ambas tablas Date en la vista de modelado.`}},answer:`C`,alert:``,explanation:`Analizar por fecha de compra y fecha de envío de forma independiente y conjunta requiere una dimensión realizadora de roles de fecha: dos tablas de fechas (date tables), cada una con una relación activa con su columna de Sales. Una relación inactiva (inactive relationship) no permitiría usar ambas fechas al mismo tiempo en el mismo objeto visual (visual) sin DAX específico en las medidas (measures).

Crear la segunda tabla de fechas como referencia de la consulta Date existente reutiliza la definición de la consulta en lugar de crear una copia independiente de la lógica del origen, que es el enfoque que el examen espera para minimizar las consultas al origen. Las tablas de fechas son pequeñas, por lo que tener dos tiene un efecto insignificante en el tamaño del modelo.`,incorrects_explanation:`• A: Auto date/time crea una tabla de fechas (date table) oculta por cada columna de fecha, aumenta el tamaño del modelo y no usa la dimensión Date existente.
• B: Duplicar la consulta crea una copia independiente de la consulta que se evalúa por separado en el origen.
• D: Importar la tabla dos veces también crea dos consultas independientes al origen de datos (data source).`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},441:{question:`Está generando perfiles de datos mediante Power Query Editor. La columna AddressLine2 de una tabla denominada Address se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-441.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico. NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Hay [opción] valores diferentes en la columna, incluidos los valores NULL.":{1:`2`,2:`11`,3:`12`,4:`23`},"Hay [opción] valores distintos de NULL que aparecen una sola vez en la columna.":{1:`2`,2:`11`,3:`12`,4:`23`}}},answer:{"Hay [opción] valores diferentes en la columna, incluidos los valores NULL.":`3`,"Hay [opción] valores distintos de NULL que aparecen una sola vez en la columna.":`2`},alert:``,explanation:`El perfil de la columna muestra "12 distinct, 11 unique". Distinct es el número de valores diferentes de la columna, y null (vacío) cuenta como uno de esos valores; la columna está vacía en un 98%, por lo que null es uno de los 12 valores distintos.

Unique es el número de valores que aparecen exactamente una vez. Null aparece muchas veces, por lo que no es único; los 11 valores únicos son valores distintos de NULL que aparecen una sola vez.`,incorrects_explanation:``,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},442:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Para su comodidad, el escenario se repite en cada pregunta. Cada pregunta presenta un objetivo y opciones de respuesta diferentes, pero el texto del escenario es exactamente el mismo en cada pregunta de esta serie.

Inicio del escenario repetido. Tiene una base de datos de Microsoft SQL Server con las tablas que se muestran en la ilustración Database Diagram.

image/PL-300/PL-300-options-442-1.png

Planea desarrollar un modelo de Power BI como se muestra en la ilustración Power BI Model.

image/PL-300/PL-300-options-442-2.png

Planea usar Power BI para importar datos de 2013 a 2015. Product Subcategory[Subcategory] contiene valores NULL. Fin del escenario repetido.

Implementa el modelo de Power BI. Debe editar la consulta de la tabla Product Category para que coincida con el modelo de Power BI deseado. ¿Cómo debe completar la consulta avanzada? Para responder, arrastre los valores adecuados a los destinos correctos. Cada valor puede usarse una vez, más de una vez o ninguna. Es posible que deba arrastrar la barra de división entre paneles o desplazarse para ver el contenido. NOTA: Cada selección correcta vale un punto.

let
    Source= Sql.Databases ("localhost"),
    DB1= Source {[Name= "DB1"]} [Data],
    dbo_DimProductCategory= DB1{[Schema= "dbo", Item= "DimProductCategory"]} [Data],
    #"Var1" = [Target 1] (dbo_DimProductCategory, {"ProductCategoryAlternateKey", "SpanishProductCategoryName", "FrenchProductCategoryName"}),
    #"Var2" = [Target 2] (#"Var1", {{ "EnglishProductCategoryName", "Category"}, {"DimProductSubcategory", "Subcategory"}})
in
    #"Var2"`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-442-3.png`,answers:{1:`Table.Combine`,2:`Table.RemoveColumns`,3:`Table.RemoveRows`,4:`Table.RenameColumns`,5:`Table.ReorderColumns`,6:`Table.SelectColumns`}},answer:{"Target 1":`2`,"Target 2":`4`},alert:``,explanation:`El primer paso recibe la tabla y una lista de nombres de columna (la clave alternativa y los nombres en español y francés) que se van a descartar, que es la firma de Table.RemoveColumns. El segundo paso recibe una lista de pares {nombre antiguo, nombre nuevo}, que es la firma de Table.RenameColumns; cambia el nombre de EnglishProductCategoryName a Category y el de la columna de la tabla relacionada a Subcategory.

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

Table.SelectColumns necesitaría la lista de columnas que se van a conservar, y Table.ReorderColumns / Table.Combine / Table.RemoveRows no coinciden con estos argumentos.`,incorrects_explanation:``,referencies:`Microsoft Learn – Table.RemoveColumns (https://learn.microsoft.com/en-us/powerquery-m/table-removecolumns)
Microsoft Learn – Table.RenameColumns (https://learn.microsoft.com/en-us/powerquery-m/table-renamecolumns)`},443:{question:`Tiene un área de trabajo (workspace) de aplicación (app) que contiene un panel (dashboard) y cuatro informes. Todos los informes se generan a partir de un único conjunto de datos (dataset) que contiene los datos de ventas de su empresa. Los informes muestran los datos configurados como se indica en la siguiente tabla.

image/PL-300/PL-300-options-443.png

Debe asegurarse de que los usuarios de los informes puedan encontrar el informe correcto mediante consultas en lenguaje natural. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Desde las propiedades del conjunto de datos (dataset), crear cuatro Featured Q&A Questions.`,B:`Desde los ajustes Format de los informes, modificar Page Information.`,C:`Desde las propiedades del conjunto de datos (dataset), modificar los ajustes Q&A and Cortana.`,D:`Desde las propiedades del área de trabajo (workspace), modificar Language Settings.`}},answer:`B`,alert:`El original indicaba C (ajustes Q&A and Cortana del conjunto de datos (dataset)). El contexto de cada informe (Contoso, demanda judicial, nueva dirección…) no está en los datos, por lo que debe configurarse la información de página de cada informe (Q&A/Cortana y nombres alternativos); por lo tanto, la respuesta más defendible es B. Pregunta antigua basada en Cortana (ya retirada).`,explanation:`La tabla describe cada informe mediante un contexto empresarial (propiedad de Contoso, cambios en la línea de productos, nueva dirección, demanda judicial) que no existe como datos en el conjunto de datos (dataset). Para que las consultas en lenguaje natural encuentren el informe adecuado, cada página del informe debe exponerse como página de respuestas y recibir nombres alternativos que los usuarios escribirían (por ejemplo, "Contoso" o "lawsuit").

Esto se configura en el panel Format del informe, en Page information: habilite Q&A/Cortana para la página y agregue nombres alternativos. Los ajustes a nivel de conjunto de datos solo habilitan el lenguaje natural para el conjunto de datos; no pueden asociar este contexto específico con cada informe.`,incorrects_explanation:`• A: Las preguntas destacadas son solo sugerencias que se muestran a los usuarios; no asignan consultas de formato libre a un informe específico.
• C: El ajuste Q&A/Cortana del conjunto de datos (dataset) solo habilita las consultas en lenguaje natural en el conjunto de datos; no describe qué informe cubre qué contexto.
• D: Los ajustes de idioma afectan al idioma de la interfaz o de Q&A, no a cómo se encuentran los informes.`,referencies:`Microsoft Learn – Best practices to optimize Q&A in Power BI (https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-best-practices)`},444:{question:`Abre powerbi.com como se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-444-1.png

Use los menús desplegables para seleccionar la opción que completa cada afirmación según la información presentada en el gráfico. NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`dropdown`,image:`image/PL-300/PL-300-options-444-2.png`,answers:{"Un administrador del inquilino (tenant) creó una clasificación de datos cuya abreviatura es [opción].":{1:`Customers`,2:`Insurance`,3:`Insurance Data`,4:`Sale`},"El panel (dashboard) usa un conjunto de datos (dataset) denominado [opción].":{1:`Customers`,2:`Insurance`,3:`Insurance Data`,4:`Sale`}}},answer:{"Un administrador del inquilino (tenant) creó una clasificación de datos cuya abreviatura es [opción].":`4`,"El panel (dashboard) usa un conjunto de datos (dataset) denominado [opción].":`2`},alert:``,explanation:`La etiqueta que se muestra junto al nombre del panel (dashboard) (Customers) en el encabezado es la abreviatura de la clasificación de datos aplicada al panel: Sale. Las etiquetas de clasificación de datos las definen los administradores del inquilino (tenant).

Q&A enumera los términos del conjunto de datos (dataset) subyacente bajo el nombre del conjunto de datos. El encabezado INSURANCE muestra que el panel Customers usa el conjunto de datos denominado Insurance. Insurance Data es el área de trabajo (workspace) y Customers es el panel.`,incorrects_explanation:``,referencies:`Microsoft Learn – Q&A for Power BI business users (https://learn.microsoft.com/en-us/power-bi/consumer/end-user-q-and-a)`},445:{question:`Tiene un modelo de Power BI que contiene las siguientes tablas:

• Product (ProductID, ProductName)
• Sales (OrderID, OrderDate, ProductID, SalespersonID, SalesAmount)
• Salesperson (SalespersonID, SalespersonName, Address)

Planea crear la siguiente medida (measure).

Measure1 = DISTINCTCOUNT ( Sales[ProductID] )

Debe crear las siguientes relaciones:

• Sales a Product
• Sales a Salesperson

La solución debe garantizar que pueda usar Measure1 para mostrar el recuento de productos vendidos por cada vendedor. ¿Cómo debe configurar las relaciones? Para responder, seleccione las opciones adecuadas en el área de respuesta. NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,image:`image/PL-300/PL-300-options-445.png`,answers:{Cardinalidad:{1:`Many to One (*:1)`,2:`One to Many (1:*)`,3:`One to One (1:1)`},"Cross filter direction":{1:`Both`,2:`Single`}}},answer:{Cardinalidad:`1`,"Cross filter direction":`2`},alert:``,explanation:`Sales es la tabla de hechos (fact table) con muchas filas por producto y por vendedor, y Product y Salesperson son tablas de dimensiones (dimension tables) con claves únicas, por lo que ambas relaciones desde Sales son de varios a uno (many-to-one) (*:1).

Measure1 cuenta los valores distintos de ProductID en la tabla Sales. Colocar Salesperson[SalespersonName] en un objeto visual (visual) filtra Sales mediante la relación de Salesperson a Sales, algo que ya permite una dirección del filtro cruzado (cross-filter direction) Single (del lado uno al lado varios). No se necesita filtrado bidireccional (bidirectional).`,incorrects_explanation:``,referencies:`Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)`},446:{question:`Tiene un informe de Power BI. Tiene una tabla denominada Data que contiene 10 millones de filas. Data se usa en los siguientes objetos visuales (visuals):

• Una tarjeta (card) que muestra el número de registros
• Un gráfico de barras (bar chart) que muestra el importe total de las transacciones por territorio
• Un gráfico de dispersión (scatter plot) que muestra el importe de la transacción y el importe del beneficio en los ejes y los puntos coloreados por territorio

Debe modificar el gráfico de dispersión para que los usuarios puedan identificar más fácilmente patrones significativos. La solución no debe afectar a la precisión de los demás objetos visuales. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Aplicar un filtro de filas a la consulta Data en Power Query Editor.`,B:`Agregar una línea de tendencia (trend line) al gráfico de dispersión (scatter plot).`,C:`Habilitar el muestreo de alta densidad en el gráfico de dispersión (scatter plot).`,D:`Agregar un campo de recuento del importe de la transacción al área de tamaño del gráfico de dispersión (scatter plot).`}},answer:`C`,alert:`El original indicaba B (línea de tendencia (trend line)). Con 10 millones de filas, el problema es el muestreo del gráfico de dispersión (scatter chart), y la opción prevista es activar el muestreo de alta densidad (C), que representa mejor la forma de los datos y los valores atípicos (outliers) sin afectar a los demás objetos visuales (visuals).`,explanation:`Con 10 millones de filas, un gráfico de dispersión (scatter chart) no puede trazar todos los puntos y debe muestrear los datos. El muestreo básico puede omitir puntos importantes y valores atípicos (outliers). El algoritmo de muestreo de alta densidad selecciona puntos que representan mejor la forma de los datos y conserva los valores atípicos, por lo que los usuarios pueden identificar patrones significativos más fácilmente.

Es un ajuste exclusivo del objeto visual (visual) de dispersión, por lo que no cambia los datos del modelo ni afecta a la tarjeta (card) o al gráfico de barras (bar chart).`,incorrects_explanation:`• A: Filtrar filas en Power Query quita datos del modelo y cambia los resultados de la tarjeta (card) y del gráfico de barras (bar chart).
• B: Una línea de tendencia (trend line) resume una única relación lineal general, pero los puntos trazados siguen siendo una muestra básica de los 10 millones de filas, por lo que los patrones y los valores atípicos (outliers) pueden seguir ocultos.
• D: Agregar un campo de tamaño convierte el gráfico en un gráfico de burbujas (bubble chart) y añade ruido visual; no aborda el muestreo del gran conjunto de datos (dataset).`,referencies:`Microsoft Learn – High-density sampling in Power BI scatter charts (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-high-density-scatter-charts)`},447:{question:`Está modificando un modelo de Power BI mediante Power BI Desktop. Tiene una tabla denominada Sales que contiene los siguientes campos.

image/PL-300/PL-300-options-447-1.png

Tiene una tabla denominada Transaction Size que contiene los siguientes datos.

image/PL-300/PL-300-options-447-2.png

Debe crear una columna calculada (calculated column) para clasificar cada transacción como pequeña, mediana o grande según el valor de Sales Amount. ¿Cómo debe completar el código? Para responder, arrastre los valores adecuados a los destinos correctos. Cada valor puede usarse una vez, más de una vez o ninguna. Es posible que deba arrastrar la barra de división entre paneles o desplazarse para ver el contenido. NOTA: Cada selección correcta vale un punto.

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
    Result`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-447-3.png`,answers:{1:`ALL`,2:`AND`,3:`CALCULATE`,4:`FILTER`,5:`OR`,6:`SUM`}},answer:{"Target 1":`4`,"Target 2":`2`,"Target 3":`3`},alert:``,explanation:`FILTER itera la tabla Transaction Size y conserva la fila cuyo intervalo contiene el importe de ventas actual. AND combina las dos condiciones (Min <= SalesTotal y Max >= SalesTotal); ambas deben ser verdaderas. A continuación, CALCULATE evalúa DISTINCT('Transaction Size'[Transaction Size]) con la tabla filtrada como argumento de filtro y devuelve el único nombre de tamaño coincidente.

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

OR haría coincidir filas en las que solo una condición es verdadera, por lo que podrían devolverse varios tamaños.`,incorrects_explanation:``,referencies:`Microsoft Learn – FILTER function (DAX) (https://learn.microsoft.com/en-us/dax/filter-function-dax)
Microsoft Learn – AND function (DAX) (https://learn.microsoft.com/en-us/dax/and-function-dax)
Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)`},448:{question:`Tiene un informe de Power BI que contiene una medida (measure) denominada Total Sales. Debe crear una nueva medida que devuelva la suma de Total Sales de un año hasta una fecha seleccionada.

¿Cómo debe completar la expresión DAX? Para responder, seleccione las opciones adecuadas en el área de respuesta. NOTA: Cada selección correcta vale un punto.

Measure =
[Box 1] (
    [Total Sales],
    [Box 2]
)`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`TOTALYTD`,2:`CALCULATE`,3:`SUM`,4:`EVALUATE`},"Box 2":{1:`'Date'[Date]`,2:`TODAY()`,3:`EOMONTH('Date'[Date])`,4:`LASTDATE('Date'[Date])`}},answer_image:`image/PL-300/PL-300-options-448.png`},answer:{"Box 1":`1`,"Box 2":`1`},alert:``,explanation:`TOTALYTD evalúa una expresión para el año hasta la fecha, hasta la última fecha del contexto de filtro (filter context) actual (la fecha seleccionada). Su segundo argumento debe ser una columna de fechas, por lo que se usa 'Date'[Date].

Measure =
TOTALYTD (
    [Total Sales],
    'Date'[Date]
)

TODAY() y EOMONTH() devuelven valores escalares, no una columna de fechas, y LASTDATE devuelve una tabla de una sola fila, por lo que no son argumentos de fechas válidos en este caso. CALCULATE necesitaría un filtro adicional como DATESYTD, y SUM no puede recibir una medida (measure).`,incorrects_explanation:``,referencies:`Microsoft Learn – TOTALYTD function (DAX) (https://learn.microsoft.com/en-us/dax/totalytd-function-dax)`},449:{question:`Tiene un área de trabajo de Power BI (Power BI workspace) que contiene un conjunto de datos (dataset), un informe y un panel (dashboard). Los siguientes grupos tienen acceso:

• Los usuarios externos pueden acceder al panel.
• Los responsables pueden acceder al panel y a un informe específico para responsables.
• Los empleados pueden acceder al panel y a un informe restringido mediante seguridad de nivel de fila (row-level security, RLS).

Necesita que todos los usuarios, incluidos los usuarios externos, puedan etiquetar a los administradores del área de trabajo si identifican un problema con el panel. La solución debe garantizar que los demás usuarios vean los problemas planteados. ¿Qué debe usar?`,options:{type:`single`,answers:{A:`suscripciones (subscriptions)`,B:`comentarios`,C:`alertas`,D:`chat en Microsoft Teams`}},answer:`B`,alert:``,explanation:`Cualquier persona que pueda ver los paneles (dashboards) (y los iconos (tiles) individuales), incluidos los usuarios invitados, puede agregarles comentarios. Los comentarios admiten @menciones para notificar a personas como los administradores del área de trabajo (workspace), y la conversación es visible para todos los que tienen acceso al panel (dashboard).`,incorrects_explanation:`• A: Las suscripciones (subscriptions) envían instantáneas del contenido por correo electrónico; no son un canal de comentarios.
• C: Las alertas de datos (data alerts) notifican a un usuario cuando el valor de un icono (tile) supera un umbral; son personales y no pueden etiquetar a otras personas.
• D: El chat de Teams está fuera del panel (dashboard), es posible que los usuarios externos no estén en la conversación y los demás usuarios del panel no verían necesariamente los problemas.`,referencies:`Microsoft Learn – Add comments to a report or dashboard (https://learn.microsoft.com/en-us/power-bi/consumer/end-user-comment)`},450:{question:`Tiene un informe de Power BI. Tiene las siguientes tablas.

image/PL-300/PL-300-options-450-1.png

Tiene la siguiente medida (measure) DAX.

image/PL-300/PL-300-options-450-2.png

Para cada una de las siguientes afirmaciones, seleccione Sí si la afirmación es verdadera. De lo contrario, seleccione No. NOTA: Cada selección correcta vale un punto.`,options:{type:`boolean`,image:`image/PL-300/PL-300-options-450-3.png`,answers:{1:`Un objeto visual (visual) de tabla que muestra la jerarquía de fechas (date hierarchy) en el nivel de año y la medida (measure) [Accounts] mostrará el número total de cuentas que estuvieron activas durante todo el año.`,2:`Un objeto visual (visual) de tabla que muestra la jerarquía de fechas (date hierarchy) en el nivel de mes y la medida (measure) [Accounts] mostrará el número total de cuentas que estuvieron activas durante todo el mes.`,3:`Un objeto visual (visual) de tabla que muestra la jerarquía de fechas (date hierarchy) en el nivel de día y la medida (measure) [Accounts] mostrará el número total de cuentas que estuvieron activas ese día.`}},answer:{1:!1,2:!1,3:!0},alert:`La imagen de la medida (measure) está recortada (solo se ve 'Accounts := CALCULATE ('), por lo que no se puede verificar la fórmula exacta; la respuesta No/No/Sí es válida tanto si filtra por el último día del período como si cuenta todas las cuentas del período.`,explanation:`Balances tiene una fila por cuenta y día mientras la cuenta está activa. La medida (measure) Accounts (un CALCULATE sobre un recuento distinto de cuentas, normalmente restringido a la última fecha del período, p. ej., LASTDATE('Date'[Date])) devuelve en el nivel de día exactamente las cuentas que tenían saldo ese día, por lo que la afirmación sobre el día es verdadera.

En el nivel de mes o de año, la medida no comprueba que la cuenta tuviera saldo todos los días del período: devuelve las cuentas activas el último día del período o las cuentas activas en cualquier momento del período. En ninguno de los dos casos es el número de cuentas activas durante todo el mes o todo el año, por lo que esas afirmaciones son falsas.`,incorrects_explanation:``,referencies:`Microsoft Learn – DISTINCTCOUNT function (DAX) (https://learn.microsoft.com/en-us/dax/distinctcount-function-dax)
Microsoft Learn – LASTDATE function (DAX) (https://learn.microsoft.com/en-us/dax/lastdate-function-dax)`},451:{question:`Tiene una tabla denominada Employee que contiene los siguientes datos.

image/PL-300/PL-300-options-451-1.png

Cada empleado tiene un responsable, como se muestra en la columna ParentEmployeeID. Todas las líneas jerárquicas conducen al CEO, en la parte superior de la jerarquía (hierarchy) organizativa.

Debe crear una columna calculada (calculated column) que devuelva el recuento de niveles desde cada empleado hasta el CEO. ¿Qué expresión DAX debe usar?`,options:{type:`single`,image:`image/PL-300/PL-300-options-451-2.png`,answers:{A:`PATHITEM(PATH(Employee[EmployeeID], Employee[ParentEmployeeID]), 1, INTEGER)`,B:`PATHCONTAINS(PATH(Employee[EmployeeID], Employee[ParentEmployeeID]), 1)`,C:`PATH(Employee[EmployeeID], Employee[ParentEmployeeID])`,D:`PATHLENGTH(PATH(Employee[EmployeeID], Employee[ParentEmployeeID]))`}},answer:`D`,alert:`El original marcaba B (PATHCONTAINS), pero su propia explicación describía PATHLENGTH. PATHCONTAINS devuelve un valor booleano; la expresión que cuenta los niveles hasta el CEO es PATHLENGTH(PATH(...)), es decir, la opción D.`,explanation:`PATH devuelve una cadena de texto delimitada con los id. de todos los antecesores del empleado actual, desde el nivel superior (CEO) hasta el propio empleado, por ejemplo, 100|101|103|104. PATHLENGTH devuelve el número de elementos de esa ruta, que es el número de niveles desde el empleado hasta el CEO.

Levels = PATHLENGTH ( PATH ( Employee[EmployeeID], Employee[ParentEmployeeID] ) )`,incorrects_explanation:`• A: PATHITEM devuelve el elemento de una posición determinada (en este caso la primera, el id. del CEO), no un recuento.
• B: PATHCONTAINS devuelve TRUE/FALSE en función de si un elemento existe en la ruta; no cuenta niveles.
• C: PATH devuelve la propia cadena de la ruta, no el número de niveles.`,referencies:`Microsoft Learn – PATHLENGTH function (DAX) (https://learn.microsoft.com/en-us/dax/pathlength-function-dax)
Microsoft Learn – PATH function (DAX) (https://learn.microsoft.com/en-us/dax/path-function-dax)
Microsoft Learn – Understanding functions for parent-child hierarchies in DAX (https://learn.microsoft.com/en-us/dax/understanding-functions-for-parent-child-hierarchies-in-dax)`},452:{question:`Tiene el modelo de datos de Power BI que se muestra en la siguiente ilustración. [Imagen de la ilustración no disponible en el origen.]

La tabla Sales tiene las siguientes columnas. [Imagen no disponible en el origen.]

El modelo de datos debe admitir los siguientes análisis:

• Ventas totales por producto y por mes en que se realizó el pedido
• Cantidades vendidas por producto y por día en que se realizó el pedido
• Número de transacciones de ventas por trimestre en que se realizó el pedido

Para cada una de las siguientes afirmaciones, seleccione Sí si la afirmación es verdadera. De lo contrario, seleccione No. NOTA: Cada selección correcta vale un punto. [Imagen de las afirmaciones no disponible en el origen.]`,options:{type:`boolean`,answers:{1:`Quitar la columna LastUpdated.`,2:`Quitar la columna ProductID.`,3:`Quitar la columna ShipDate.`}},answer:{1:!0,2:!1,3:!0},alert:`Las imágenes de la ilustración, las columnas y las afirmaciones no se pudieron extraer del PDF; las afirmaciones se han reconstruido a partir de la explicación original y no se pueden verificar.`,explanation:`Todos los análisis requeridos son por producto y por fecha del pedido (día, mes, trimestre). ProductID es la clave que relaciona Sales con Product, por lo que es necesaria para cualquier análisis "por producto" y no se puede quitar.

LastUpdated es una columna de auditoría y ShipDate registra un evento distinto de la fecha del pedido; ninguna es necesaria para los análisis indicados, por lo que quitarlas reduce el tamaño del modelo sin perder funcionalidad.`,incorrects_explanation:``,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},453:{question:`Debe crear un tema de Power BI (Power BI theme) que se usará en varios informes. El tema incluirá la marca corporativa para el tamaño de fuente, el color y el formato de los gráficos de barras (bar charts). ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Desde Power BI Desktop, personalizar el tema (theme) actual.`,B:`Desde Power BI Desktop, usar un tema (theme) de informe integrado.`,C:`Crear un tema (theme) como archivo JSON e importar el tema en Power BI Desktop.`,D:`Crear un tema (theme) como archivo PBIVIZ e importar el tema en Power BI Desktop.`}},answer:`C`,alert:``,explanation:`Un archivo JSON de tema (theme) de informe puede definir la paleta de colores, las clases de texto (tamaños y colores de fuente) y visualStyles para objetos visuales (visuals) específicos, como los gráficos de barras (bar charts). El mismo archivo JSON puede importarse (Browse for themes) en todos los informes, lo que lo convierte en la opción adecuada para una marca corporativa reutilizable.`,incorrects_explanation:`• A: Personalizar el tema (theme) actual se aplica solo al informe actual (se puede exportar, pero por sí solo no cubre el formato detallado por objeto visual (visual) en varios informes).
• B: Los temas integrados no contienen la marca corporativa.
• D: PBIVIZ es el formato de paquete de los objetos visuales personalizados, no de los temas.`,referencies:`Microsoft Learn – Use report themes in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes)
Microsoft Learn – Report theme JSON file format (https://learn.microsoft.com/en-us/power-bi/create-reports/report-themes-create-custom)`},454:{question:`Un responsable puede representar solo a un único país. Debe usar la seguridad de nivel de fila (row-level security, RLS) para cumplir los siguientes requisitos:

• Los responsables solo deben ver los datos de su país respectivo.
• El número de roles de RLS debe minimizarse.

¿Qué dos acciones debe realizar? Cada respuesta correcta presenta una solución completa. NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Crear un único rol que filtre Country[ManagerEmail] mediante la función DAX USERNAME.`,B:`Crear un único rol que filtre Country[ManagerEmail] mediante la función DAX USEROBJECTID.`,C:`Para la relación entre Purchase Detail y Purchase, seleccionar Apply security filter in both directions.`,D:`Crear un rol para cada país.`,E:`Para la relación entre Purchase y Purchase Detail, cambiar Cross filter direction a Single.`}},answer:[`A`,`C`],alert:`La ilustración del modelo (tablas Country, Purchase y Purchase Detail) no aparece en el PDF, por lo que no se puede verificar la dirección de las relaciones; se mantienen A y C, la respuesta habitual.`,explanation:`Un único rol dinámico minimiza el número de roles: la regla compara la columna de correo electrónico del responsable con la identidad del usuario que ha iniciado sesión. En el servicio Power BI, USERNAME() (al igual que USERPRINCIPALNAME()) devuelve el UPN del usuario, que coincide con la dirección de correo electrónico.

El filtro de seguridad de la tabla Country debe llegar a los datos de compras. En este modelo, el filtro tiene que cruzar la relación entre Purchase y Purchase Detail en contra de su dirección predeterminada, por lo que la relación debe ser bidireccional (bidirectional) con Apply security filter in both directions habilitado; de lo contrario, los filtros de RLS se propagan solo del lado uno al lado varios.`,incorrects_explanation:`• B: USEROBJECTID devuelve el id. de objeto de Microsoft Entra (un GUID), que no coincide con una columna de correo electrónico.
• D: Un rol por país es RLS estática y no minimiza el número de roles.
• E: Establecer la relación en Single impide que el filtro de seguridad llegue a la tabla requerida.`,referencies:`Microsoft Learn – Row-level security (RLS) with Power BI (https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
Microsoft Learn – Bi-directional relationship guidance (https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering)`},455:{question:`Está creando un informe en Power BI Desktop. Carga una extracción de datos que incluye un campo de texto libre denominado col1.

Debe analizar la distribución de frecuencia de las longitudes de cadena en col1. La solución no debe afectar al tamaño del modelo. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`En el informe, agregar una columna calculada (calculated column) DAX que calcule la longitud de col1.`,B:`En el informe, agregar una función DAX que calcule la longitud media de col1.`,C:`Desde Power Query Editor, agregar una columna que calcule la longitud de col1.`,D:`Desde Power Query Editor, cambiar la distribución de Column profile para agrupar por longitud para col1.`}},answer:`D`,alert:`El original indicaba A (columna calculada (calculated column) DAX), pero cualquier columna nueva afecta al tamaño del modelo. El perfil de columna de Power Query permite agrupar la distribución por longitud de texto sin agregar nada al modelo, por lo que la respuesta correcta es D.`,explanation:`En Power Query Editor, el panel Column profile muestra un gráfico de distribución de valores para la columna seleccionada. En las columnas de texto, el gráfico puede agruparse por Text length (Group by > Text length), lo que muestra directamente la distribución de frecuencia de las longitudes de cadena.

La generación de perfiles de datos (data profiling) es solo una herramienta de tiempo de diseño en Power Query Editor: no agrega ningún paso ni ninguna columna, por lo que no cambia el tamaño del modelo.`,incorrects_explanation:`• A: Una columna calculada (calculated column) se almacena en el modelo y aumenta su tamaño.
• B: Una longitud media es un único valor, no una distribución de frecuencia.
• C: Una nueva columna de Power Query se carga en el modelo y aumenta su tamaño.`,referencies:`Microsoft Learn – Using the data profiling tools (https://learn.microsoft.com/en-us/power-query/data-profiling-tools)`},456:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Tiene un informe de Power BI que importa una tabla de fechas (date table) y una tabla de ventas de un origen de datos (data source) de base de datos de Azure SQL. La tabla de ventas tiene las siguientes claves externas (foreign keys) de fecha:

• Due Date
• Order Date
• Delivery Date

Debe admitir el análisis de las ventas a lo largo del tiempo en función de todas las claves externas de fecha.

Solución: Desde Power Query Editor, cambia el nombre de la consulta de fechas a Due Date. Hace referencia a la consulta Due Date dos veces para crear las consultas de Order Date y Delivery Date.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`Esto crea tres tablas de fechas (date tables) realizadoras de roles (Due Date, Order Date y Delivery Date). Cada una puede tener una relación activa con su clave externa (foreign key) correspondiente en la tabla de ventas, por lo que las ventas pueden analizarse a lo largo del tiempo por cualquiera de las fechas, de forma independiente o conjunta. Hacer referencia a la consulta original es la forma recomendada de crear tablas de dimensiones (dimension tables) realizadoras de roles en Power Query.`,incorrects_explanation:`• B: La solución sí admite el análisis por las tres claves de fecha.`,referencies:`Microsoft Learn – Understand star schema and the importance for Power BI (https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},457:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Desde Power Query Editor, genera perfiles de los datos que se muestran en la siguiente ilustración.

image/PL-300/PL-300-options-457.png

La columna IoT ID es única para cada fila de la consulta. Debe analizar los eventos de IoT por hora y día del año. La solución debe mejorar el rendimiento del conjunto de datos (dataset).

Solución: Crea una columna personalizada (custom column) que concatena la columna IoT GUID y la columna IoT ID y, a continuación, elimina las columnas IoT GUID e IoT ID.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`La solución no hace nada con la columna IoT DateTime, por lo que no permite el análisis por hora y día del año. Además, crea una columna de texto larga y 100% única, que se comprime mal y aumenta el tamaño del modelo. El enfoque correcto es quitar las columnas GUID/ID de alta cardinalidad que no son necesarias y dividir IoT DateTime en columnas de fecha y hora (tiempo) de menor cardinalidad.`,incorrects_explanation:`• A: La columna concatenada es texto de cardinalidad aún mayor y no se aborda el análisis temporal.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},458:{question:`Tiene la siguiente consulta en Power Query Editor.

image/PL-300/PL-300-options-458.png

Debe dar forma a la consulta para mostrar las tres columnas siguientes:

• Month
• Sales
• Year

¿Qué debe seleccionar en Power Query Editor?`,options:{type:`single`,answers:{A:`Pivot column`,B:`Merge columns`,C:`Unpivot columns`,D:`Transpose`}},answer:`C`,alert:``,explanation:`La consulta tiene una fila por mes y una columna por año (2020, 2021). Seleccionar las columnas de año y elegir Unpivot columns (o seleccionar Month y elegir Unpivot other columns) las convierte en pares atributo/valor: la columna Attribute pasa a ser Year y la columna Value pasa a ser Sales, junto con Month.`,incorrects_explanation:`• A: Pivot hace lo contrario: convierte los valores de las filas en columnas.
• B: Merge columns concatena columnas en una sola columna de texto.
• D: Transpose intercambia todas las filas y columnas, con lo que los meses quedan como columnas en lugar de las tres columnas requeridas.`,referencies:`Microsoft Learn – Unpivot columns (https://learn.microsoft.com/en-us/power-query/unpivot-column)`},459:{question:`Tiene un archivo CSV que contiene quejas de usuarios. El archivo contiene una columna denominada Logged. Logged contiene la fecha y la hora en que se produjo cada queja. Los datos de Logged tienen el siguiente formato: 2018-12-31 at 08:59.

Debe poder analizar las quejas por la fecha registrada y usar una jerarquía de fechas (date hierarchy) integrada. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Crear una columna a partir de ejemplos que comience con 2018-12-31.`,B:`Aplicar una transformación para extraer los últimos 11 caracteres de la columna Logged y establecer el tipo de datos de la nueva columna en Date.`,C:`Aplicar una transformación para extraer los primeros 11 caracteres de la columna Logged.`,D:`Dividir la columna Logged usando "at" como delimitador (delimiter).`}},answer:`D`,alert:`Pregunta discutida: algunas fuentes indican la opción A (columna a partir de ejemplos). Se mantiene D porque la división agrega automáticamente el paso de cambio de tipo y genera una columna de tipo Date.`,explanation:`Una jerarquía de fechas (date hierarchy) integrada requiere una columna de tipo Date. Dividir Logged por el delimitador (delimiter) " at " genera una parte de fecha (2018-12-31) y una parte de hora (08:59). Power Query agrega automáticamente un paso Changed Type después de la división, por lo que la primera columna se detecta como Date y puede usarse con la jerarquía de fechas.`,incorrects_explanation:`• A: Column from examples genera una extracción de texto; no se garantiza que la nueva columna tenga el tipo Date sin un paso adicional.
• B: Los últimos 11 caracteres son "at 08:59" más parte de la fecha, no una fecha válida.
• C: Los primeros 11 caracteres incluyen un espacio final y el resultado sigue siendo texto, por lo que no hay ninguna jerarquía de fechas (date hierarchy) disponible.`,referencies:`Microsoft Learn – Split columns by delimiter (https://learn.microsoft.com/en-us/power-query/split-columns-delimiter)
Microsoft Learn – Auto date/time guidance in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/guidance/auto-date-time)`},460:{question:`Tiene el modelo de datos de Power BI que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-460.png

Debe crear una medida (measure) para contar el número de categorías de productos que tuvieron productos vendidos durante un período seleccionado. ¿Cómo debe completar la expresión DAX? Para responder, seleccione las opciones adecuadas en el área de respuesta. NOTA: Cada selección correcta vale un punto.

Product Categories Sold =
CALCULATE ( [Box 1] [Box 2] )`,options:{type:`hotspot`,subtype:`dropdown`,answers:{"Box 1":{1:`DISTINCTCOUNT('Product'[ProductCategory]),`,2:`COUNT('Product'[ProductCategory]),`,3:`DISTINCTCOUNT('Sales'[ProductID]),`,4:`SUM('Sales'[SalesQuantity]),`},"Box 2":{1:`'Sales'`,2:`'Product'`,3:`'Product'[ProductCategory]`,4:`'Date'`}}},answer:{"Box 1":`1`,"Box 2":`1`},alert:``,explanation:`DISTINCTCOUNT('Product'[ProductCategory]) cuenta las categorías únicas. Por sí sola contaría todas las categorías de Product, porque los filtros sobre Date llegan a Sales pero no fluyen de vuelta de Sales a Product (dirección única).

Usar la tabla 'Sales' como argumento de filtro de CALCULATE aplica como filtro la tabla Sales expandida (solo las filas de ventas visibles en el período seleccionado, incluidas sus filas relacionadas de Product), por lo que solo se cuentan las categorías con ventas en ese período.

Product Categories Sold =
CALCULATE (
    DISTINCTCOUNT ( 'Product'[ProductCategory] ),
    'Sales'
)`,incorrects_explanation:``,referencies:`Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)
Microsoft Learn – DISTINCTCOUNT function (DAX) (https://learn.microsoft.com/en-us/dax/distinctcount-function-dax)`},461:{question:`Tiene un sitio de Microsoft SharePoint Online que contiene varias bibliotecas de documentos. Una de las bibliotecas de documentos contiene informes de fabricación guardados como archivos de Microsoft Excel. Todos los informes de fabricación tienen la misma estructura de datos.

Debe usar Power BI Desktop para cargar solo los informes de fabricación en una tabla para su análisis. ¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Obtener datos de una carpeta de SharePoint, escribir la URL del sitio y, a continuación, seleccionar Combine & Load.`,B:`Obtener datos de una lista de SharePoint y escribir la URL del sitio. Seleccionar Combine & Transform y, a continuación, filtrar por la ruta de acceso de la carpeta a la biblioteca de informes de fabricación.`,C:`Obtener datos de una lista de SharePoint, escribir la URL del sitio y, a continuación, seleccionar Combine & Load.`,D:`Obtener datos de una carpeta de SharePoint y escribir la URL del sitio. Seleccionar Transform y, a continuación, filtrar por la ruta de acceso de la carpeta a la biblioteca de informes de fabricación.`}},answer:`D`,alert:``,explanation:`El conector de carpeta de SharePoint recibe la URL del sitio y enumera todos los archivos de todas las bibliotecas de documentos del sitio. Al seleccionar Transform Data se abre Power Query Editor, donde se filtra la columna Folder Path por la biblioteca de informes de fabricación y, a continuación, se combinan los archivos de Excel restantes en una tabla.`,incorrects_explanation:`• A: Combine & Load combina archivos de todas las bibliotecas sin filtrar primero.
• B: El conector de lista de SharePoint lee elementos de lista, no archivos de una biblioteca de documentos.
• C: Conector incorrecto y sin filtrado de la biblioteca.`,referencies:`Microsoft Learn – SharePoint folder connector (https://learn.microsoft.com/en-us/power-query/connectors/sharepoint-folder)
Microsoft Learn – Combine files overview (https://learn.microsoft.com/en-us/power-query/combine-files-overview)`},462:{question:`Está creando un modelo de datos para un informe de Power BI. Tiene datos con el formato que se muestra en la siguiente tabla.

image/PL-300/PL-300-options-462-1.png

Debe crear un gráfico de barras agrupadas (clustered bar chart) como el que se muestra en la siguiente ilustración.

image/PL-300/PL-300-options-462-2.png

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Desde Power Query Editor, dividir la columna Machine-User mediante un delimitador (delimiter).`,B:`En una función DAX, crear dos columnas calculadas (calculated columns) denominadas Machine y User mediante la función SUBSTITUTE.`,C:`Desde Power Query Editor, crear una columna que contenga los tres últimos dígitos de la columna Machine-User.`,D:`En una función DAX, crear dos medidas (measures) denominadas Machine y User mediante la función SUBSTITUTE.`}},answer:`A`,alert:``,explanation:`El gráfico usa Machine en el eje y User en la leyenda (legend), por lo que la columna combinada Machine-User (p. ej., ABC-123) debe convertirse en dos columnas. Split Column by Delimiter con "-" en Power Query Editor genera Machine (ABC) y User (123) en un solo paso.`,incorrects_explanation:`• B: SUBSTITUTE reemplaza texto; no extrae las partes anterior o posterior al delimitador (delimiter).
• C: Solo crea la columna User; seguiría faltando la columna Machine.
• D: Las medidas (measures) no se pueden usar como categorías del eje o de la leyenda (legend).`,referencies:`Microsoft Learn – Split columns by delimiter (https://learn.microsoft.com/en-us/power-query/split-columns-delimiter)`},463:{question:`Tiene una hoja de cálculo de Microsoft Excel que contiene los datos que se muestran en la siguiente tabla.

image/PL-300/PL-300-options-463-1.png

Planea crear un modelo de datos para un informe de Power BI. Debe preparar los datos para que estén disponibles para el modelo en el formato que se muestra en la siguiente tabla.

image/PL-300/PL-300-options-463-2.png

¿Qué tres acciones debe realizar en secuencia en Power Query Editor? Para responder, mueva las acciones adecuadas de la lista de acciones al área de respuesta y ordénelas correctamente.`,options:{type:`sortable`,image:`image/PL-300/PL-300-options-463-3.png`,answers:{1:`Agrupar por [Department],[School1],[School2],[School3],[School4] y crear una nueva columna denominada [Avg Score] que use la función AVERAGE en la columna [Stage].`,2:`Seleccionar las columnas [Department] y [Stage] y anular su dinamización.`,3:`Seleccionar las columnas [Department] y [Stage] y anular la dinamización (unpivot) de las demás columnas.`,4:`Cambiar el nombre de la columna [Attribute] a [School] y el de la columna [Value] a [Score].`,5:`Agrupar por [Department] y [School] y crear una nueva columna denominada [Avg Score] que use la función AVERAGE en la columna [Score].`}},answer:[`3`,`4`,`5`],alert:``,explanation:`Unpivot other columns (con Department y Stage seleccionadas) convierte School1–School4 en pares Attribute/Value. Cambiar sus nombres a School y Score les da nombres significativos. Agrupar por Department y School con Average de Score genera Avg Score (p. ej., Mathematics/School1 = (75 + 80) / 2 = 77.5).`,incorrects_explanation:``,referencies:`Microsoft Learn – Unpivot columns (https://learn.microsoft.com/en-us/power-query/unpivot-column)
Microsoft Learn – Group by or summarize rows (https://learn.microsoft.com/en-us/power-query/group-by)`},464:{question:`Tiene un modelo de Power BI que contiene una tabla denominada Sales. La tabla Sales contiene las siguientes columnas:

• Order Line ID
• Product ID
• Unit Price
• Order ID
• Quantity

Los pedidos se identifican de forma única mediante el id. de pedido y pueden tener varias líneas de pedido. Cada línea de un pedido contiene un id. de producto diferente.

Debe escribir una medida (measure) DAX que cuente el número de pedidos. ¿Qué fórmula debe usar?`,options:{type:`single`,answers:{A:`COUNTROWS('Sales')`,B:`COUNT('Sales'[Order ID])`,C:`COUNTA('Sales'[Order ID])`,D:`DISTINCTCOUNT('Sales'[Order ID])`}},answer:`D`,alert:``,explanation:`Sales tiene granularidad de línea de pedido, por lo que el mismo Order ID aparece una vez por línea. DISTINCTCOUNT('Sales'[Order ID]) cuenta cada id. de pedido una sola vez, que es el número de pedidos.`,incorrects_explanation:`• A: COUNTROWS cuenta líneas de pedido, no pedidos.
• B: COUNT cuenta cada valor de Order ID que no está en blanco, es decir, líneas de pedido.
• C: COUNTA también cuenta cada valor que no está en blanco, es decir, líneas de pedido.`,referencies:`Microsoft Learn – DISTINCTCOUNT function (DAX) (https://learn.microsoft.com/en-us/dax/distinctcount-function-dax)`},465:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Tiene cinco informes y dos paneles (dashboards) en un área de trabajo (workspace). Debe conceder a todos los usuarios de la organización acceso de lectura a un panel (dashboard) y tres informes.

Solución: En Microsoft Entra ID (antes Azure AD), crea un grupo que contiene a todos los usuarios. Comparte cada informe seleccionado y el panel con el grupo.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:`El original indicaba B (No), con el argumento de que no es el 'procedimiento recomendado' (se necesitaría una aplicación (app)). Compartir cada informe y el panel (dashboard) con un grupo de Entra ID que contiene a todos los usuarios sí les da acceso de lectura solo a estos elementos, por lo que cumple el objetivo. Pregunta debatible; algunas fuentes indican B.`,explanation:`Compartir un informe o un panel (dashboard) concede a los destinatarios el permiso Read sobre ese elemento específico. Power BI admite compartir con grupos de seguridad de Microsoft Entra (Microsoft Entra security groups) (y grupos habilitados para correo), por lo que compartir los tres informes seleccionados y el panel con un grupo que contiene a todos los usuarios da a todos los usuarios de la organización acceso de lectura exactamente a esos elementos y a nada más del área de trabajo (workspace).

Publicar una aplicación (app) con una audiencia suele ser la forma recomendada de distribuir contenido de forma amplia, pero el requisito en este caso es solo conceder acceso de lectura a un subconjunto de elementos, y compartir por elemento con un grupo lo consigue. (Los destinatarios siguen necesitando una licencia Pro/PPU, o el área de trabajo debe estar en una capacidad (capacity) Premium/Fabric, para que los usuarios gratuitos vean el contenido.)`,incorrects_explanation:`• B: Compartir con un grupo de seguridad (security group) es una forma admitida de conceder acceso Read a informes y paneles (dashboards) individuales; las preferencias de procedimientos recomendados (como usar una aplicación (app)) no hacen que la solución incumpla el objetivo indicado.`,referencies:`Microsoft Learn – Share Power BI reports and dashboards with coworkers and others (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-share-dashboards)
Microsoft Learn – Ways to collaborate and share in Power BI (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-how-to-collaborate-distribute-dashboards-reports)`},466:{question:`Tiene un conjunto de datos de Power BI (Power BI dataset) denominado Finance que se hospeda en un área de trabajo (workspace) de Power BI. El equipo de finanzas de su empresa NO es miembro actualmente de ningún rol del área de trabajo de Power BI.

Debe permitir que el equipo de finanzas use Microsoft Excel para analizar el conjunto de datos Finance.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Crear un rol de seguridad de nivel de fila (row-level security, RLS) y agregar el equipo de finanzas al rol como miembros.`,B:`Proporcionar un libro de Excel que esté conectado al conjunto de datos (dataset) Finance.`,C:`Conceder al equipo de finanzas permisos de escritura en el conjunto de datos (dataset) Finance.`,D:`Conceder al equipo de finanzas permisos Build en el conjunto de datos (dataset) Finance.`}},answer:`D`,alert:``,explanation:`Analyze in Excel (y cualquier conexión de Excel a un modelo semántico de Power BI (Power BI semantic model)) requiere que el usuario tenga el permiso Build en el conjunto de datos (dataset), o un rol del área de trabajo (workspace) de Contributor o superior. Dado que el equipo de finanzas no tiene ningún rol del área de trabajo, conceder el permiso Build es la forma con menos privilegios de permitirle conectarse desde Excel y crear tablas dinámicas sobre el conjunto de datos Finance sin poder modificarlo.`,incorrects_explanation:`• A: Los roles de RLS solo filtran los datos para los usuarios que ya tienen acceso; no conceden permiso para conectarse al conjunto de datos (dataset).
• B: Un libro conectado previamente sigue produciendo un error si los usuarios no tienen el permiso Build en el conjunto de datos.
• C: El permiso Write permite a los usuarios modificar el conjunto de datos; es más de lo necesario para el análisis en Excel.`,referencies:`Microsoft Learn – Build permission for shared semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-build-permissions)
Microsoft Learn – Analyze in Excel (https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-analyze-in-excel)`},467:{question:`Tiene el archivo CSV que se muestra en la siguiente tabla.

image/PL-300/PL-300-options-467.png

Usa Power Query Editor para obtener una vista previa de los datos del archivo. Debe transformar los datos para cumplir los siguientes requisitos:

• La primera columna debe contener el mes.
• La segunda columna debe contener el año.
• La tercera columna debe contener el importe de los pedidos del mes y el año.

¿Qué transformación debe usar primero?`,options:{type:`single`,answers:{A:`anular la dinamización (unpivot)`,B:`dinamizar (pivot)`,C:`transponer (transpose)`,D:`quitar`}},answer:`A`,alert:``,explanation:`El archivo tiene un diseño de tabla cruzada (ancho): una fila por mes y una columna por año (2021, 2022). Seleccionar la columna Month y usar Unpivot Other Columns (o anular la dinamización (unpivot) de las columnas de año) genera tres columnas: Month, Attribute (el año) y Value (el importe de los pedidos). A continuación, puede cambiar el nombre de Attribute a Year y el de Value a Amount.`,incorrects_explanation:`• B: Dinamizar (pivot) convierte los valores de las filas en columnas y hace la tabla más ancha, lo contrario de lo que se requiere.
• C: Transponer (transpose) intercambia filas y columnas, con lo que los meses quedan como columnas; no genera las columnas Month/Year/Amount.
• D: Quitar las columnas de año eliminaría los importes de los pedidos.`,referencies:`Microsoft Learn – Unpivot columns (https://learn.microsoft.com/en-us/power-query/unpivot-column)`},468:{question:`Un usuario crea un informe de Power BI denominado ReportA que usa un tema (theme) personalizado. Usted crea un panel (dashboard) denominado DashboardA.

Debe asegurarse de que DashboardA use el tema personalizado. La solución debe minimizar el esfuerzo de desarrollo.

¿Qué dos acciones debe realizar? Cada respuesta correcta presenta parte de la solución. NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Desde DashboardA, cargar un tema (theme) JSON.`,B:`Publicar ReportA en la galería de temas (themes) de Microsoft Power BI Community.`,C:`Desde DashboardA, crear un tema (theme) personalizado.`,D:`Desde ReportA, guardar el tema (theme) actual.`,E:`Publicar ReportA en Power BI.`}},answer:[`A`,`D`],alert:``,explanation:`En Power BI Desktop, use View > Themes > Save current theme en ReportA para exportar el tema (theme) personalizado como archivo JSON. Después, en el servicio Power BI, abra DashboardA, seleccione Edit > Dashboard theme, elija Custom y Upload JSON theme para aplicar el mismo tema.

Esto reutiliza la definición del tema existente en lugar de volver a crearla, lo que minimiza el esfuerzo.`,incorrects_explanation:`• B: La galería de temas (themes) de la comunidad sirve para compartir temas públicamente; no es necesaria para aplicar un tema a su panel (dashboard).
• C: Crear un tema personalizado manualmente en el panel implica volver a introducir todos los colores, lo que supone más esfuerzo.
• E: Publicar el informe no aplica su tema al panel.`,referencies:`Microsoft Learn – Use report themes in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes)
Microsoft Learn – Use dashboard themes in the Power BI service (https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboard-themes)`},469:{question:`Planea usar Power BI Desktop para crear un panel (dashboard) de seguimiento de errores que extraerá datos de Analytics en Azure DevOps.

Desde Power BI Desktop, debe configurar un conector de datos para autenticarse en Azure DevOps. La solución debe cumplir los siguientes requisitos:

• Usar vistas de Analytics.
• Filtrar los datos desde la nube.

¿Qué conector debe usar?`,options:{type:`single`,answers:{A:`Consultas de OData`,B:`Azure DevOps (Boards only)`,C:`Azure DevOps Server (Boards only)`,D:`OData feed`}},answer:`B`,alert:``,explanation:`El conector Azure DevOps (Boards only) (el conector de datos de Power BI para Azure DevOps Services) se conecta al servicio en la nube y expone las vistas de Analytics. Las vistas de Analytics definen los filtros y los campos en el lado servidor, por lo que los datos se filtran en Azure DevOps antes de cargarse en Power BI.`,incorrects_explanation:`• A: Las consultas de OData son una técnica para consultar Analytics, no un conector que use vistas de Analytics.
• C: Azure DevOps Server (Boards only) está destinado a Azure DevOps Server local, no al servicio en la nube.
• D: El conector genérico OData feed consulta directamente el punto de conexión (endpoint) OData de Analytics y no usa vistas de Analytics.`,referencies:`Microsoft Learn – Connect to Analytics with the Power BI Data Connector (https://learn.microsoft.com/en-us/azure/devops/report/powerbi/data-connector-connect)
Microsoft Learn – What are Analytics views? (https://learn.microsoft.com/en-us/azure/devops/report/powerbi/what-are-analytics-views)`},470:{question:`Tiene un origen de datos (data source) que contiene una columna. La columna contiene datos que distinguen mayúsculas de minúsculas. Tiene un modelo semántico de Power BI (Power BI semantic model) en modo DirectQuery. Se conecta al modelo y descubre que contiene valores no definidos y errores.

Debe resolver el problema.

Solución: Normaliza las mayúsculas y minúsculas en la consulta de origen o en Power Query Editor.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`El motor de Power BI (VertiPaq/DAX) no distingue mayúsculas de minúsculas, mientras que muchos orígenes de DirectQuery sí las distinguen. Cuando coexisten valores como 'ABC' y 'abc', el motor y el origen discrepan sobre qué valores son iguales, lo que puede producir resultados inesperados o no definidos y errores.

Normalizar las mayúsculas y minúsculas (por ejemplo, con UPPER() en la consulta de origen o con Text.Upper / Format > UPPERCASE en Power Query, que se pliega al origen) elimina la ambigüedad, por lo que el problema se resuelve.`,incorrects_explanation:`• B: Normalizar las mayúsculas y minúsculas es la forma documentada de evitar las discrepancias de distinción entre mayúsculas y minúsculas entre el motor de Power BI y un origen de DirectQuery que distingue mayúsculas de minúsculas.`,referencies:`Microsoft Learn – DirectQuery in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about)
Microsoft Learn – Power Query query folding (https://learn.microsoft.com/en-us/power-query/query-folding-basics)`},471:{question:`Tiene un informe de Power BI que contiene un objeto visual (visual).

Debe proporcionar a los usuarios la capacidad de cambiar el tipo de objeto visual sin afectar a la vista de los demás usuarios.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Desde Tabular Editor, crear una nueva perspectiva.`,B:`Desde Report settings, seleccionar Personalize visuals.`,C:`Desde el panel Bookmarks, seleccionar Focus mode y, a continuación, seleccionar Add.`,D:`Desde Visual options en Report settings, seleccionar Use the modern visual header with updated styling options.`}},answer:`B`,alert:``,explanation:`Habilitar Personalize visuals (Options > Report settings) permite a los consumidores del informe cambiar el tipo de objeto visual (visual), intercambiar medidas (measures) o dimensiones, etc., directamente en el informe. Sus cambios afectan solo a su propia vista y pueden guardarse como marcadores (bookmarks) personales; el informe no cambia para los demás usuarios.`,incorrects_explanation:`• A: Las perspectivas definen subconjuntos de objetos del modelo; no permiten a los usuarios cambiar el tipo de un objeto visual (visual).
• C: Los marcadores (bookmarks) capturan un estado predefinido del informe; no permiten que los consumidores cambien los tipos de objeto visual por sí mismos.
• D: El encabezado moderno de los objetos visuales es un requisito previo para que aparezca el icono de personalización, pero no habilita la personalización.`,referencies:`Microsoft Learn – Let users personalize visuals in a report (https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-personalize-visuals)`},472:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) denominado Model1 que se ejecuta en modo de almacenamiento (storage mode) Import.

Debe reducir el tamaño de Model1.

¿Qué dos acciones debe realizar? Cada respuesta correcta presenta una solución completa. NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Resumir los datos de detalle.`,B:`Cambiar la relación activa entre tablas a una relación inactiva (inactive relationship).`,C:`Optimizar los tipos de datos de las columnas.`,D:`Actualizar a Power BI Premium.`,E:`Implementar seguridad de nivel de fila (row-level security, RLS).`}},answer:[`A`,`C`],alert:``,explanation:`El tamaño de un modelo de Import depende del número de filas y columnas, así como de la cardinalidad y los tipos de datos de las columnas. Resumir (agrupar) los datos de detalle a una granularidad mayor reduce el número de filas, y optimizar los tipos de datos de las columnas (por ejemplo, convertir claves de texto en números enteros o fecha y hora en fecha) mejora la compresión. Ambas son técnicas documentadas de reducción de datos.`,incorrects_explanation:`• B: El estado de la relación solo afecta a la propagación de filtros; no quita los datos almacenados.
• D: Premium aumenta el límite de tamaño, pero no hace que el modelo sea más pequeño.
• E: RLS filtra los datos en tiempo de consulta; todos los datos siguen almacenados en el modelo.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},473:{question:`Tiene un origen de datos (data source) que contiene una columna. La columna contiene datos que distinguen mayúsculas de minúsculas. Tiene un modelo semántico de Power BI (Power BI semantic model) en modo DirectQuery. Se conecta al modelo y descubre que contiene valores no definidos y errores.

Debe resolver el problema.

Solución: Convierte implícitamente los valores a los tipos requeridos.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`El problema se debe a una discrepancia en la distinción entre mayúsculas y minúsculas entre el motor de Power BI, que no las distingue, y el origen, que sí las distingue. Convertir los tipos de datos (de forma implícita o explícita) no cambia las mayúsculas y minúsculas de los valores de texto, por lo que los valores que difieren solo en ellas siguen provocando resultados no definidos y errores. Normalizar las mayúsculas y minúsculas es la solución correcta.`,incorrects_explanation:`• A: La conversión de tipos no aborda las diferencias de mayúsculas y minúsculas en el texto, que son la causa raíz.`,referencies:`Microsoft Learn – DirectQuery in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about)
Microsoft Learn – Data types in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-types)`},474:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Tiene una puerta de enlace de datos local (on-premises data gateway). Debe reducir la cantidad de datos enviados a través de la puerta de enlace por los modelos semánticos (semantic models) que se ejecutan en el modo de almacenamiento (storage mode) Import.

Solución: Aumenta los intervalos de Automatic page refresh.

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`Automatic page refresh se aplica solo a orígenes de DirectQuery (y a algunos de conexión dinámica (live connection)); vuelve a consultar el origen desde la página del informe. En los modelos de Import, la puerta de enlace (gateway) se usa solo durante las actualizaciones (refreshes) del modelo semántico (semantic model), por lo que cambiar los intervalos de actualización automática de la página no tiene ningún efecto en los datos que se envían a través de la puerta de enlace.`,incorrects_explanation:`• A: Automatic page refresh no se admite para datos en modo Import, por lo que no puede reducir el tráfico de la puerta de enlace (gateway) para estos modelos.`,referencies:`Microsoft Learn – Automatic page refresh in Power BI (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-automatic-page-refresh)
Microsoft Learn – Data refresh in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)`},475:{question:`Nota: Esta pregunta forma parte de una serie de preguntas que presentan el mismo escenario. Cada pregunta de la serie contiene una solución única que podría cumplir los objetivos indicados. Algunos conjuntos de preguntas podrían tener más de una solución correcta, mientras que otros podrían no tener ninguna solución correcta. Después de responder a una pregunta de esta sección, NO podrá volver a ella. Como resultado, estas preguntas no aparecerán en la pantalla de revisión.

Tiene una puerta de enlace de datos local (on-premises data gateway). Debe reducir la cantidad de datos enviados a través de la puerta de enlace por los modelos semánticos (semantic models) que se ejecutan en el modo de almacenamiento (storage mode) Import.

Solución: Configura la actualización incremental (incremental refresh).

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`A`,alert:``,explanation:`Con la actualización incremental (incremental refresh), en cada actualización solo se vuelven a consultar en el origen las particiones (partitions) más recientes (la ventana de actualización), en lugar de toda la tabla. En un origen local, eso significa que pasan muchos menos datos por la puerta de enlace (gateway) en cada actualización.`,incorrects_explanation:`• B: La actualización incremental (incremental refresh) está diseñada específicamente para reducir el volumen de datos consultados y transferidos durante la actualización.`,referencies:`Microsoft Learn – Incremental refresh and real-time data for semantic models (https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview)`},476:{question:`Tiene un archivo PBIX que contiene información confidencial. Debe proteger la información para cumplir los siguientes requisitos:

• Solo los usuarios internos deben poder abrir el archivo si se comparte por correo electrónico.
• Una vez publicado el archivo, solo los usuarios internos deben poder abrir el modelo semántico (semantic model) y el informe descargados del servicio Power BI.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Usar una conexión dinámica (live connection) para el archivo.`,B:`Desde el servicio Power BI, aplicar una etiqueta de confidencialidad (sensitivity label).`,C:`Certificar el modelo semántico (semantic model) y el informe.`,D:`Desde Microsoft Power BI Desktop, aplicar una etiqueta de confidencialidad (sensitivity label).`}},answer:`D`,alert:``,explanation:`Una etiqueta de confidencialidad (sensitivity label) con cifrado aplicada en Power BI Desktop protege el propio archivo .pbix, por lo que, si se envía por correo electrónico, solo los usuarios autorizados (internos) pueden abrirlo. Cuando se publica el archivo, la etiqueta se aplica al modelo semántico (semantic model) y al informe resultantes, y los archivos descargados del servicio heredan la etiqueta y su protección.`,incorrects_explanation:`• A: Una conexión dinámica (live connection) no cifra el archivo .pbix ni restringe el acceso a él.
• B: Una etiqueta aplicada en el servicio no protege el archivo .pbix original que puede compartirse por correo electrónico antes de la publicación.
• C: La certificación es una aprobación (endorsement), no un control de seguridad.`,referencies:`Microsoft Learn – Sensitivity labels in Power BI (https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-security-sensitivity-label-overview)
Microsoft Learn – Apply sensitivity labels in Power BI (https://learn.microsoft.com/en-us/power-bi/enterprise/service-security-apply-data-sensitivity-labels)`},477:{question:`Usa Power Query Editor para obtener una vista previa de los datos que se muestran en la siguiente ilustración. (La ilustración no está disponible en el origen: las dos primeras filas no contienen datos y la fila 3 contiene los nombres de columna metricorder, metric, actual y goal.)

Confirma que los datos siempre comenzarán en la fila 3 y que la fila 3 siempre contendrá los nombres de las columnas.

¿Cómo debe dar forma a la consulta? Para responder, seleccione las opciones adecuadas en el área de respuesta. NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{"Primera transformación":{1:`Remove Top Rows (quitar 2 filas)`},"Segunda transformación":{1:`Use First Row as Headers`}}},answer:{"Primera transformación":`1`,"Segunda transformación":`1`},alert:`Las imágenes de la ilustración y del área de respuesta no se pudieron extraer del PDF; la respuesta se ha reconstruido a partir de la explicación original.`,explanation:`Dado que los datos siempre comienzan en la fila 3, use primero Home > Remove Rows > Remove Top Rows y quite 2 filas. La fila 3 (metricorder, metric, actual, goal) se convierte entonces en la primera fila.

A continuación, use Use First Row as Headers (Promote Headers) para convertir esa fila en los nombres de columna y reemplazar Column1, Column2, etc.`,incorrects_explanation:``,referencies:`Microsoft Learn – Remove or keep rows (https://learn.microsoft.com/en-us/power-query/remove-rows)
Microsoft Learn – Promote or demote column headers (https://learn.microsoft.com/en-us/power-query/table-promote-demote-headers)`},478:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) que contiene dos tablas denominadas Dim Location y Fact Deliveries. Las relaciones entre las tablas están configuradas como se muestra en la siguiente tabla.

image/PL-300/PL-300-options-478-1.png

El modelo contiene una medida (measure) que tiene la siguiente fórmula.

Deliveries = COUNTROWS ( 'Fact Deliveries' )

Debe crear una medida que cuente las entregas por ubicación de destino. ¿Cómo debe completar la expresión DAX? Para responder, arrastre las funciones adecuadas a los destinos correctos. Cada función puede usarse una vez, más de una vez o ninguna.

Deliveries by Destination = [Target 1] ([Deliveries], [Target 2] ('Dim Location'[Location ID], 'Fact Deliveries'[Destination Location ID]))`,options:{type:`draggable`,image:`image/PL-300/PL-300-options-478-2.png`,answers:{1:`ALLSELECTED`,2:`CALCULATE`,3:`USERELATIONSHIP`,4:`CALCULATETABLE`,5:`CROSSFILTER`,6:`KEEPFILTERS`}},answer:{"Target 1":`2`,"Target 2":`3`},alert:``,explanation:`La relación sobre Origin Location ID está activa y la relación sobre Destination Location ID está inactiva. Para contar las entregas por destino, envuelva la medida (measure) en CALCULATE y use USERELATIONSHIP como modificador de filtro para activar la relación inactiva (inactive relationship) en ese cálculo:

Deliveries by Destination =
CALCULATE (
    [Deliveries],
    USERELATIONSHIP ( 'Dim Location'[Location ID], 'Fact Deliveries'[Destination
Location ID] )
)`,incorrects_explanation:``,referencies:`Microsoft Learn – USERELATIONSHIP function (DAX) (https://learn.microsoft.com/en-us/dax/userelationship-function-dax)
Microsoft Learn – CALCULATE function (DAX) (https://learn.microsoft.com/en-us/dax/calculate-function-dax)`},479:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) denominado Model1 que se ejecuta en modo de almacenamiento (storage mode) Import.

Debe reducir el tamaño de Model1. La solución NO debe aumentar los tiempos de respuesta de las consultas del informe.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Anular la dinamización (unpivot) de las columnas innecesarias.`,B:`Cambiar el nombre de las columnas innecesarias.`,C:`Cambiar Model1 al modo de almacenamiento (storage mode) DirectQuery.`,D:`Quitar las columnas innecesarias.`}},answer:`D`,alert:``,explanation:`Quitar las columnas que no se necesitan (filtrado vertical) es la técnica de reducción de datos más eficaz para los modelos de Import: cada columna consume memoria y almacenamiento. No agrega sobrecarga a las consultas, por lo que los tiempos de respuesta del informe no aumentan.`,incorrects_explanation:`• A: Anular la dinamización convierte columnas en filas y normalmente aumenta el número de filas; no quita datos innecesarios.
• B: Cambiar el nombre solo modifica los metadatos; el tamaño de los datos no cambia.
• C: DirectQuery quita los datos importados, pero normalmente hace que las consultas del informe sean más lentas, lo que incumple el requisito.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},480:{question:`Tiene una puerta de enlace de datos local (on-premises data gateway). Debe reducir la cantidad de datos enviados a través de la puerta de enlace por los modelos semánticos (semantic models) que se ejecutan en el modo de almacenamiento (storage mode) Import.

Solución: Disminuye la frecuencia de actualización de la memoria caché del panel (dashboard).

¿Cumple esto el objetivo?`,options:{type:`boolean`,answers:{A:!0,B:!1}},answer:`B`,alert:``,explanation:`En los modelos de Import, las actualizaciones (refreshes) de la memoria caché de los iconos (tiles) del panel (dashboard) consultan el modelo semántico (semantic model) ya almacenado en Power BI, no el origen local, por lo que no usan la puerta de enlace (gateway). La puerta de enlace se usa solo para la actualización del modelo semántico; para reducir el tráfico de la puerta de enlace, habría que reducir la frecuencia de actualización o el volumen de datos actualizados (por ejemplo, con la actualización incremental (incremental refresh)).`,incorrects_explanation:`• A: Las actualizaciones de la memoria caché del panel (dashboard) para los modelos de Import no envían datos a través de la puerta de enlace (gateway).`,referencies:`Microsoft Learn – Data refresh in Power BI (https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)`},481:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) que contiene las siguientes tablas.

image/PL-300/PL-300-options-481.png

Todas las tablas usan el mismo origen de datos (data source). Debe reducir el número de relaciones limitadas del modelo cambiando el modo de almacenamiento (storage mode) de determinadas tablas. La solución NO debe afectar a la latencia de los datos.

¿Qué modo de almacenamiento debe seleccionar para las tablas Customer y Geography? Para responder, seleccione las opciones adecuadas en el área de respuesta. NOTA: Cada selección correcta vale un punto.`,options:{type:`hotspot`,subtype:`table`,answers:{Customer:{1:`DirectQuery`,2:`Dual`,3:`Import`},Geography:{1:`DirectQuery`,2:`Dual`,3:`Import`}}},answer:{Customer:`2`,Geography:`2`},alert:`Algunas fuentes indican Geography = DirectQuery (la relación Dual–DirectQuery del mismo origen ya es normal). Se mantiene Dual para ambas tablas, como en el original, porque es la práctica recomendada para las dimensiones en los modelos compuestos (composite models).`,explanation:`Survey Response es la única tabla Import, por lo que su relación con la tabla DirectQuery Customer es una relación limitada (entre grupos de origen). Establecer Customer en Dual hace que pertenezca a los grupos de origen de Import y de DirectQuery, por lo que sus relaciones con Survey Response (Import) y Sales (DirectQuery) son ambas normales. Las consultas que involucran Sales siguen ejecutándose en DirectQuery en el origen, por lo que la latencia de los datos de hechos no se ve afectada.

Geography filtra ambas tablas de hechos (fact tables) a través de Customer. Establecerla también en Dual mantiene coherente toda la cadena de dimensiones, por lo que Geography → Customer → Survey Response puede resolverse en la memoria caché de Import y Geography → Customer → Sales en DirectQuery, sin introducir relaciones limitadas. Importar Geography cambiaría su latencia, y dejarla en DirectQuery obligaría a que la ruta de Survey Response cruzara grupos de origen.`,incorrects_explanation:``,referencies:`Microsoft Learn – Manage storage mode in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode)
Microsoft Learn – Model relationships in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)`},482:{question:`Intenta abrir un archivo PBIX en Microsoft Power BI Desktop y recibe el siguiente mensaje de error en Power Query Editor.

DataSource.Error: Could not find file D:\\Data.txt.

¿Cómo debe resolver el problema?`,options:{type:`single`,answers:{A:`Cambiar el formato del archivo a CSV.`,B:`Usar una puerta de enlace de datos local (on-premises data gateway).`,C:`Cambiar la ruta de acceso del archivo Data.txt.`,D:`Actualizar las bibliotecas cliente de Microsoft OLE DB Provider en el equipo cliente.`}},answer:`C`,alert:``,explanation:`El error significa que Power BI Desktop no puede encontrar el archivo de origen en D:\\Data.txt, normalmente porque el PBIX se abrió en otro equipo o porque el archivo se movió o cambió de nombre. Actualice la ruta de acceso de origen (Transform data > Data source settings > Change Source, o edite el paso Source en Power Query) a la ubicación actual del archivo.`,incorrects_explanation:`• A: El problema es la ubicación del archivo, no su formato.
• B: El servicio Power BI usa una puerta de enlace (gateway) para llegar a los datos locales; Power BI Desktop no la usa para encontrar un archivo local.
• D: Los proveedores OLE DB son irrelevantes para leer un archivo de texto que no se puede encontrar.`,referencies:`Microsoft Learn – Data sources in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-sources)`},483:{question:`Tiene un modelo semántico de Power BI (Power BI semantic model) que contiene una tabla con las siguientes columnas.

image/PL-300/PL-300-options-483.png

Los usuarios solo usan la parte de fecha del valor de TransactionDate al realizar análisis de datos.

Debe minimizar el tamaño del modelo sin afectar al análisis.

¿Qué dos acciones debe realizar? Cada respuesta correcta presenta parte de la solución. NOTA: Cada selección correcta vale un punto.`,options:{type:`multiple`,answers:{A:`Cambiar el tipo de datos de la columna TransactionDate a Date.`,B:`Quitar la columna TransactionID.`,C:`Quitar la columna PostDate.`,D:`Cambiar el tipo de datos de la columna PostDate a Date.`}},answer:[`A`,`C`],alert:`La pregunta no indica explícitamente qué columnas se usan; se mantienen A y C (PostDate se considera sin uso), pero algunas fuentes proponen quitar TransactionID.`,explanation:`Cambiar TransactionDate de Date/Time a Date reduce drásticamente su cardinalidad (un valor por día en lugar de uno por segundo), lo que mejora la compresión sin afectar al análisis, porque los usuarios solo usan la parte de fecha.

PostDate es una columna de fecha y hora de alta cardinalidad que no se usa para el análisis, por lo que quitarla reduce el tamaño del modelo sin ningún impacto en los informes.`,incorrects_explanation:`• B: TransactionID identifica cada gasto y puede ser necesaria para el análisis a nivel de transacción (p. ej., recuentos, exploración en profundidad (drill-down)); quitarla podría afectar al análisis.
• D: Convertir PostDate a Date reduce el tamaño menos que quitar la columna que no se usa.`,referencies:`Microsoft Learn – Data reduction techniques for Import modeling (https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction)`},484:{question:`Tiene un informe de Power BI que contiene una tarjeta (card). La tarjeta muestra el valor de los ingresos del año hasta la fecha.

Debe asegurarse de que los usuarios de lectores de pantalla puedan leer el valor al interactuar inicialmente con la tarjeta. El valor debe mantenerse actualizado a medida que se actualiza el conjunto de datos (dataset).

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Rellenar el texto alternativo (alt text) mediante formato condicional (conditional formatting) con una medida (measure) DAX.`,B:`Agregar el valor al texto del título del gráfico.`,C:`Convertir la tarjeta (card) en un cuadro de texto.`,D:`Rellenar el texto alternativo (alt text) con un valor estático.`}},answer:`A`,alert:``,explanation:`Los lectores de pantalla anuncian el texto alternativo (alt text) de un objeto visual (visual) cuando el usuario navega hasta él por primera vez. El texto alternativo admite el formato condicional (conditional formatting) (fx), por lo que puede enlazarlo a una medida (measure) DAX como "Year-to-date revenue is " & FORMAT([YTD Revenue], "$#,0"). La medida se vuelve a evaluar después de cada actualización (refresh), por lo que el valor anunciado se mantiene actualizado.`,incorrects_explanation:`• B: El título está pensado para dar nombre al objeto visual (visual); el texto alternativo (alt text) es la propiedad de accesibilidad que los lectores de pantalla leen primero.
• C: Un cuadro de texto muestra texto estático y no se actualizaría con el conjunto de datos (dataset).
• D: El texto alternativo estático no se actualiza cuando se actualizan los datos.`,referencies:`Microsoft Learn – Design Power BI reports for accessibility (https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports)`},485:{question:`Está creando un nuevo modelo semántico (semantic model) en Microsoft Power BI Desktop. Se conecta a un origen de datos (data source) usado recientemente y recibe un mensaje de error que indica que la contraseña ha expirado.

Debe actualizar las credenciales del origen de datos.

¿Qué debe hacer?`,options:{type:`single`,answers:{A:`Desde la pestaña Modeling, seleccionar Manage Roles y, a continuación, agregar un rol.`,B:`Desde Options, seleccionar Data Load y, a continuación, seleccionar Clear Cache.`,C:`Desde Power Query Editor, seleccionar Refresh Preview.`,D:`Desde Data source settings, seleccionar el origen de datos (data source) y, a continuación, seleccionar Edit Permissions.`}},answer:`D`,alert:``,explanation:`Power BI Desktop almacena las credenciales del origen de datos (data source), que se administran en File > Options and settings > Data source settings. Seleccione el origen de datos, elija Edit Permissions y, a continuación, seleccione Edit en las credenciales para escribir la nueva contraseña.`,incorrects_explanation:`• A: Manage Roles configura la seguridad de nivel de fila (row-level security), no las credenciales del origen de datos (data source).
• B: Borrar la caché de datos no cambia las credenciales guardadas.
• C: Refresh Preview reutiliza las credenciales almacenadas (expiradas) y vuelve a producir un error.`,referencies:`Microsoft Learn – Data sources in Power BI Desktop (https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-sources)`}};export{e as default};