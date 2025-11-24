package org.light.challenge.service

import org.light.challenge.config.WorkflowConfiguration
import org.light.challenge.model.ApprovalResult
import org.light.challenge.model.FieldType
import org.light.challenge.model.InvoiceApprovalRequest
import org.light.challenge.model.WorkflowConfig
import org.light.challenge.model.WorkflowRule

class WorkflowService {
    
    private val config: WorkflowConfig = WorkflowConfiguration.loadConfig()
    
    fun executeWorkflow(request: InvoiceApprovalRequest): ApprovalResult {
        return evaluateRule(config.startRuleId, request)
    }
    
    private fun evaluateRule(ruleId: String, request: InvoiceApprovalRequest): ApprovalResult {
        val rule = config.rules[ruleId]
        
        if (rule == null) {
            return executeAction(ruleId, request)
        }
        
        val conditionMet = evaluateCondition(rule, request)
        val nextStep = if (conditionMet) rule.trueBranch else rule.falseBranch
        
        return evaluateRule(nextStep, request)
    }
    
    private fun evaluateCondition(rule: WorkflowRule, request: InvoiceApprovalRequest): Boolean {
        val fieldValue = getFieldValue(rule.conditionField, request)
        val ruleValue = rule.getValue()
        
        return when (rule.conditionFieldType) {
            FieldType.NUMBER -> {
                val requestNum = fieldValue as Double
                val ruleNum = ruleValue as Double
                evaluateNumericCondition(requestNum, rule.operator, ruleNum)
            }
            FieldType.STRING -> {
                val requestStr = fieldValue as String
                val ruleStr = ruleValue as String
                evaluateStringCondition(requestStr, rule.operator, ruleStr)
            }
            FieldType.BOOLEAN -> {
                val requestBool = fieldValue as Boolean
                val ruleBool = ruleValue as Boolean
                evaluateBooleanCondition(requestBool, rule.operator, ruleBool)
            }
        }
    }
    
    private fun getFieldValue(fieldName: String, request: InvoiceApprovalRequest): Any {
        return when (fieldName) {
            "amount" -> request.amount!!
            "department" -> request.department!!
            "requiresManagerApproval" -> request.requiresManagerApproval!!
            else -> throw IllegalArgumentException("Unknown field: $fieldName")
        }
    }
    
    private fun evaluateNumericCondition(value: Double, operator: String, threshold: Double): Boolean {
        return when (operator) {
            "GT" -> value > threshold
            "LT" -> value < threshold
            "GTE" -> value >= threshold
            "LTE" -> value <= threshold
            "EQ" -> value == threshold
            "NEQ" -> value != threshold
            else -> throw IllegalArgumentException("Invalid numeric operator: $operator")
        }
    }
    
    private fun evaluateStringCondition(value: String, operator: String, target: String): Boolean {
        return when (operator) {
            "EQ" -> value.equals(target, ignoreCase = true)
            "NEQ" -> !value.equals(target, ignoreCase = true)
            "CONTAINS" -> value.contains(target, ignoreCase = true)
            "STARTS_WITH" -> value.startsWith(target, ignoreCase = true)
            "ENDS_WITH" -> value.endsWith(target, ignoreCase = true)
            else -> throw IllegalArgumentException("Invalid string operator: $operator")
        }
    }
    
    private fun evaluateBooleanCondition(value: Boolean, operator: String, target: Boolean): Boolean {
        return when (operator) {
            "EQ" -> value == target
            "NEQ" -> value != target
            else -> throw IllegalArgumentException("Invalid boolean operator: $operator")
        }
    }
    
    private fun executeAction(actionId: String, request: InvoiceApprovalRequest): ApprovalResult {
        val action = config.actions[actionId]
            ?: throw IllegalArgumentException("Unknown action: $actionId")
        
        return ApprovalResult(
            approver = action.approver,
            notificationChannel = action.channel,
            message = action.message
        )
    }
}