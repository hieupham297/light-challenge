package org.light.challenge.model

import com.fasterxml.jackson.annotation.JsonProperty
import javax.validation.constraints.*

data class InvoiceApprovalRequest(
    @JsonProperty("amount")
    @field:NotNull(message = "Amount is required")
    @field:DecimalMin(value = "0.0", inclusive = false, message = "Amount must be positive")
    @field:DecimalMax(value = "1000000.0", message = "Amount must not exceed 1,000,000")
    val amount: Double?,

    @JsonProperty("department")
    @field:NotNull(message = "Department is required")
    @field:NotBlank(message = "Department cannot be empty")
    @field:Size(min = 2, max = 50, message = "Department must be between 2 and 50 characters")
    val department: String?,

    @JsonProperty("requiresManagerApproval")
    @field:NotNull(message = "Manager approval flag is required")
    val requiresManagerApproval: Boolean?
)

data class ApprovalResult(
    val approver: String,
    val notificationChannel: String,
    val message: String
)