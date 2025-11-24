package org.light.challenge.model

enum class FieldType {
    NUMBER,
    STRING,
    BOOLEAN
}

data class WorkflowRule(
    val id: String,
    val name: String,
    val conditionField: String,
    val conditionFieldType: FieldType,
    val operator: String,
    val numericValue: Double?,
    val stringValue: String?,
    val booleanValue: Boolean?,
    val trueBranch: String,
    val falseBranch: String
) {
    init {
        val nonNullCount = listOfNotNull(numericValue, stringValue, booleanValue).size
        require(nonNullCount == 1) { "Exactly one value must be specified" }
        
        when (conditionFieldType) {
            FieldType.NUMBER -> require(numericValue != null) { "Numeric value required for NUMBER type" }
            FieldType.STRING -> require(stringValue != null) { "String value required for STRING type" }
            FieldType.BOOLEAN -> require(booleanValue != null) { "Boolean value required for BOOLEAN type" }
        }
    }
    
    fun getValue(): Any = when (conditionFieldType) {
        FieldType.NUMBER -> numericValue!!
        FieldType.STRING -> stringValue!!
        FieldType.BOOLEAN -> booleanValue!!
    }
}

data class WorkflowAction(
    val id: String,
    val approver: String,
    val channel: String,
    val message: String
)

data class WorkflowConfig(
    val startRuleId: String,
    val rules: Map<String, WorkflowRule>,
    val actions: Map<String, WorkflowAction>
)