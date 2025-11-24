package org.light.challenge.rest

import org.light.challenge.model.ApprovalResult
import org.light.challenge.model.InvoiceApprovalRequest
import org.light.challenge.service.WorkflowService
import javax.validation.Valid
import javax.validation.constraints.NotNull
import javax.ws.rs.*
import javax.ws.rs.core.MediaType
import javax.ws.rs.core.Response

@Path("/workflow")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
class WorkflowResource {
    
    private val workflowService = WorkflowService()

    @POST
    @Path("/execute")
    fun executeWorkflow(@Valid @NotNull request: InvoiceApprovalRequest): Response {
        return try {
            val result: ApprovalResult = workflowService.executeWorkflow(request)
            
            println(result.message)
            
            Response.ok(result).build()
            
        } catch (e: Exception) {
            e.printStackTrace()
            Response.status(Response.Status.INTERNAL_SERVER_ERROR)
                .entity(mapOf("error" to "Internal server error: ${e.message}"))
                .build()
        }
    }

    @GET
    @Path("/health")
    fun health(): Response {
        return Response.ok(mapOf("status" to "ok", "service" to "workflow")).build()
    }
}