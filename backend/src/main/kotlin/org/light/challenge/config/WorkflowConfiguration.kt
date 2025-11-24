package org.light.challenge.config

import org.light.challenge.model.FieldType
import org.light.challenge.model.WorkflowAction
import org.light.challenge.model.WorkflowConfig
import org.light.challenge.model.WorkflowRule

object WorkflowConfiguration {
    
    fun loadConfig(): WorkflowConfig {
        return WorkflowConfig(
            startRuleId = "rule_1",
            rules = loadRules(),
            actions = loadActions()
        )
    }
    
    private fun loadRules(): Map<String, WorkflowRule> {
        return mapOf(
            "rule_1" to WorkflowRule(
                id = "rule_1",
                name = "Check high value invoice",
                conditionField = "amount",
                conditionFieldType = FieldType.NUMBER,
                operator = "GT",
                numericValue = 10000.0,
                stringValue = null,
                booleanValue = null,
                trueBranch = "rule_2",
                falseBranch = "rule_3"
            ),
            "rule_2" to WorkflowRule(
                id = "rule_2",
                name = "Check marketing department",
                conditionField = "department",
                conditionFieldType = FieldType.STRING,
                operator = "EQ",
                numericValue = null,
                stringValue = "marketing",
                booleanValue = null,
                trueBranch = "action_cmo",
                falseBranch = "action_cfo"
            ),
            "rule_3" to WorkflowRule(
                id = "rule_3",
                name = "Check medium value invoice",
                conditionField = "amount",
                conditionFieldType = FieldType.NUMBER,
                operator = "GT",
                numericValue = 5000.0,
                stringValue = null,
                booleanValue = null,
                trueBranch = "rule_4",
                falseBranch = "action_finance"
            ),
            "rule_4" to WorkflowRule(
                id = "rule_4",
                name = "Check manager approval required",
                conditionField = "requiresManagerApproval",
                conditionFieldType = FieldType.BOOLEAN,
                operator = "EQ",
                numericValue = null,
                stringValue = null,
                booleanValue = true,
                trueBranch = "action_manager",
                falseBranch = "action_finance"
            )
        )
    }
    
    private fun loadActions(): Map<String, WorkflowAction> {
        return mapOf(
            "action_cfo" to WorkflowAction(
                id = "action_cfo",
                approver = "CFO",
                channel = "slack",
                message = "Sending approval request to CFO via Slack"
            ),
            "action_cmo" to WorkflowAction(
                id = "action_cmo",
                approver = "CMO",
                channel = "email",
                message = "Sending approval request to CMO via email"
            ),
            "action_manager" to WorkflowAction(
                id = "action_manager",
                approver = "Finance Manager",
                channel = "email",
                message = "Sending approval request to Finance Manager via email"
            ),
            "action_finance" to WorkflowAction(
                id = "action_finance",
                approver = "Finance Team",
                channel = "slack",
                message = "Sending approval request to Finance Team via Slack"
            )
        )
    }
}