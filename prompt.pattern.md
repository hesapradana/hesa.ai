Prompt Engineering Patterns Guide

This guide provides a systematic approach to selecting appropriate prompt patterns for various tasks when working with open-source language models. Implementing the correct pattern significantly improves output reliability and performance.

Why Patterns Matter

Prompt patterns serve distinct purposes in language model interactions:

Zero shot provides instructions without examples, relying on the model's existing knowledge.
Few shot demonstrates specific examples for the model to follow as templates.
Chain of Thought breaks complex reasoning into sequential steps for methodical problem-solving.
Selecting the appropriate pattern significantly improves output accuracy, consistency, and reliability across applications.

Pattern Chooser Table

The table below helps you quickly identify the most effective prompt pattern for your specific task, matching common use cases with optimal approaches to maximize model performance.

TASK TYPE	RECOMMENDED PATTERN	WHY IT WORKS
Simple Q&A, definitions	
Zero shot
Model already knows; instructions suffice
Extraction / classification	
Few shot (1-3 samples)
Teaches exact labels & JSON keys
Creative writing	
Zero shot + role
Freedom + persona = coherent style
Multi-step math / logic	
Chain of Thought
Forces stepwise reasoning
Edge-case heavy tasks	
Few shot (2-5 samples)
Covers exceptions & rare labels
Mission-critical accuracy	
Guided CoT + Self Consistency
Multiple reasoned paths to a consensus
Tool-use / knowledge-heavy tasks	
ReAct (Reasoning + Acting)
Thinks, calls tools, repeats for grounded solutions.
Concise yet comprehensive summarization	
Chain of Density (CoD)
Stepwise compression keeps essentials, cuts fluff.
Accuracy-critical facts	
Chain of Verification (CoVe)
Asks and answers its own checks, then fixes.
Customer Support Ticket Processing Use Case

Throughout this guide, we'll use the practical example of automating customer support ticket processing. This enterprise-relevant use case demonstrates how different prompt patterns can improve:

Initial ticket triage and categorization
Issue urgency assessment
Information extraction from customer communications
Resolution suggestions and draft responses
Ticket summarization for team handoffs
Using AI to enhance support ticket processing can reduce agent workload, accelerate response times, ensure consistent handling, and enable better tracking of common issues. Each prompt pattern offers distinct advantages for specific aspects of the support workflow.

Zero Shot

Zero shot prompting tells a large-language model exactly what you want without supplying a single demonstration. The model leans on the general-purpose knowledge it absorbed during pre-training to infer the right output. You provide instructions but no examples, allowing the model to apply its existing understanding to the task.

When to use

USE CASE	WHY ZERO SHOT WORKS
Sentiment classification	Model has seen millions of examples during training; instructions suffice
Basic information extraction (e.g., support ticket triage)	Simple extraction of explicit data points requires minimal guidance
Urgent support ticket assessment	Clear indicators of urgency are typically explicit in customer language
Standard content formatting	Straightforward style adjustments like formalization or simplification
Language translation	Well-established task with clear inputs and outputs
Content outlines and summaries	Follows common structural patterns; benefits from brevity
Support Ticket Zero Shot Example

This example demonstrates using zero shot prompting to quickly analyze a customer support ticket for essential information.


Prompt:


Analyze the following customer support ticket and provide a JSON output containing:
- A brief 'summary' of the issue.
- The 'category' of the issue (e.g., Technical, Billing, Inquiry).
- The 'urgency' level (Low, Medium, High).
- A 'suggested_next_action' for the support team.

Ticket:
## Support Ticket ##

Ticket ID: TSK-2024-00123
Customer Name: Jane Doe
Customer Email: jane.doe@example.com
Customer ID: CUST-78910
Date Submitted: 2025-05-19 10:30 AM UTC
Product/Service: SuperWidget Pro
Subject: Cannot log in to my account

Issue Description:
I've been trying to log into my SuperWidget Pro account for the past 3 hours with no success. I keep getting an "Authentication Error (Code: 503)" message. I tried resetting my password, but I'm not receiving the reset email. I need urgent access to my project files for a client meeting this afternoon. My username is janedoe_widgets.
Why This Works

Zero shot prompting works effectively for this basic ticket analysis because:

The task involves common support concepts (categorization, urgency assessment) that models have encountered frequently in training data
The instruction clearly states the expected output format and fields
The customer's issue is described in straightforward terms with explicit mentions of errors and impact
No specialized domain knowledge is required for this initial assessment
The approach is ideal for quick initial triage before more detailed processing, allowing support systems to rapidly assign tickets without the overhead of examples.

Common Zero Shot Limitations and Challenges

Ambiguous asks - vague instructions invite the model to hallucinate; add role + task + format cues.
Hidden complexity - tasks that look simple (e.g., nested condition extraction) often need few shot or chain of thought.
Over-creative output - for deterministic tasks, keep temperature at 0.2 or less.
One Shot & Few Shot

A one shot prompt includes exactly one worked example; a few shot prompt provides several (typically 3-8) examples. Both rely on the model's in-context learning to imitate the demonstrated input to output mapping. Because the demonstrations live in the prompt, you get the benefits of "training" without fine-tuning: you can swap tasks or tweak formats instantly by editing examples.

When to use

USE CASE	WHY ONE/FEW SHOT WORKS
Structured output (JSON, SQL, XML)	Examples nail the exact keys, quoting, or delimiters you need
Support ticket categorization with nuanced or custom labels	A few examples teach proper categorization schemes specific to your organization
Domain-specific extraction from technical support tickets	Demonstrations anchor the terminology and extraction patterns
Edge-case handling for unusual tickets	Show examples of tricky inputs to teach disambiguation strategies
Consistent formatting of support responses	Examples ensure adherence to company communication standards
Custom urgency criteria based on business rules	Examples demonstrate how to apply organization-specific Service Level Agreement (SLA) definitions
Support Ticket Few Shot Example

This example demonstrates using few shot prompting to extract detailed, structured information from support tickets according to a specific schema.


Prompt:


### Example 1
Ticket:
## Support Ticket ##

Ticket ID: TSK-2024-00122
Customer Name: John Smith
Customer Email: john.smith@example.com
Customer ID: CUST-45678
Date Submitted: 2024-03-14 09:15 AM UTC
Product/Service: SuperWidget Pro
Subject: Billing cycle error - double charged

Issue Description:
I was charged twice for my monthly subscription on March 10th. The first charge is $29.99 and then there's another identical charge of $29.99 on the same day. I've never had this happen before. Please refund the duplicate charge. My subscription ID is SUB-9876.

Output:
{
"ticket_id": "TSK-2024-00122",
"customer_info": {
  "name": "John Smith",
  "email": "john.smith@example.com",
  "customer_id": "CUST-45678"
},
"submission_details": {
  "date_submitted": "2024-03-14 09:15 AM UTC",
  "product_service": "SuperWidget Pro",
  "subject": "Billing cycle error - double charged"
},
"issue_analysis": {
  "summary": "Customer was double-charged $29.99 for their monthly subscription on March 10th.",
  "category": "Billing Issue",
  "sub_category": "Double Charge",
  "urgency": "Medium",
  "subscription_id": "SUB-9876"
},
"suggested_resolution": {
  "next_step_internal": "Verify the duplicate charge and process refund.",
  "draft_response_to_customer": "Dear John, I'm sorry to hear about the duplicate charge for your SuperWidget Pro subscription. I've verified the issue and have initiated a refund of $29.99 to your original payment method. This should appear in your account within 3-5 business days. Please let me know if you have any other questions."
}
}

### Example 2
Ticket:
## Support Ticket ##

Ticket ID: TSK-2024-00115
Customer Name: Sarah Johnson
Customer Email: sarah.j@example.com
Customer ID: CUST-33456
Date Submitted: 2024-03-12 14:22 PM UTC
Product/Service: SuperWidget Lite
Subject: Feature request - dark mode

Issue Description:
I love using SuperWidget Lite but it's hard on my eyes when working late. Could you please add a dark mode option? Most apps I use have this feature now. Not urgent but would really improve my experience! Thanks for considering.

Output:
{
"ticket_id": "TSK-2024-00115",
"customer_info": {
  "name": "Sarah Johnson",
  "email": "sarah.j@example.com",
  "customer_id": "CUST-33456"
},
"submission_details": {
  "date_submitted": "2024-03-12 14:22 PM UTC",
  "product_service": "SuperWidget Lite",
  "subject": "Feature request - dark mode"
},
"issue_analysis": {
  "summary": "Customer requests adding dark mode to SuperWidget Lite to reduce eye strain when working late.",
  "category": "Feature Request",
  "sub_category": "UI Enhancement",
  "urgency": "Low"
},
"suggested_resolution": {
  "next_step_internal": "Add to product feature request backlog for consideration in upcoming sprint planning.",
  "draft_response_to_customer": "Dear Sarah, thank you for your suggestion about adding dark mode to SuperWidget Lite. I've forwarded your request to our product team for consideration in our future updates. We appreciate your feedback as it helps us improve our product. I'll make a note in your account so we can notify you if this feature becomes available."
}
}

### Task
Using the format from the examples, analyze the following ticket:

Ticket:
## Support Ticket ##

Ticket ID: TSK-2024-00123
Customer Name: Jane Doe
Customer Email: jane.doe@example.com
Customer ID: CUST-78910
Date Submitted: 2024-03-15 10:30 AM UTC
Product/Service: SuperWidget Pro
Subject: Cannot log in to my account

Issue Description:
I've been trying to log into my SuperWidget Pro account for the past 3 hours with no success. I keep getting an "Authentication Error (Code: 503)" message. I tried resetting my password, but I'm not receiving the reset email. I need urgent access to my project files for a client meeting this afternoon. My username is janedoe_widgets.
Why This Works

Few shot prompting works effectively for detailed support ticket analysis because:

The examples provide a precise template for the expected JSON structure, including all required fields and formatting
The examples demonstrate proper categorization and sub-categorization according to ticket content
The model learns how to extract implicit information (like usernames mentioned in the text) by seeing it done in examples
The urgency assessment criteria (with three different urgency levels across examples) helps calibrate the model's understanding of priority
Response drafting follows the tone and format demonstrated in the examples, maintaining consistency with company standards
The approach is particularly valuable when you need to extract information according to a specific schema or organization-specific categorization system that might not match general knowledge patterns.

Tips

Token budget: If your examples are long, consider using only 2-3 to avoid excessive prompt length.
Diversity: Include examples that demonstrate different categories, urgency levels, and edge cases.
Specificity: Choose examples that demonstrate exactly the fields and format you want in the output.
Over-fitting: Too many very similar examples can cause the model to copy content verbatim; maintain variety.
Order effects: Place the most representative or complex examples last as they tend to influence the model most strongly.
Chain of Thought

Chain of Thought (CoT) is a prompt engineering technique that explicitly instructs the model to think through a problem step-by-step before producing the answer. In its simplest form you add a phrase like "Let's think step by step." This cue triggers the model to emit a sequence of reasoning statements (the "chain") followed by a conclusion. Zero shot CoT works effectively on arithmetic and commonsense questions, while few shot CoT supplies handcrafted exemplars for more complex domains.

When to use

PROBLEM TYPE	WHY COT HELPS
Math & logic word problems	Forces explicit arithmetic steps
Multi-hop Q&A / retrieval	Encourages sequential evidence gathering
Complex support ticket analysis	Breaks down issue diagnosis into logical components
Content plans & outlines	Structures longform content creation
Policy / safety analysis	Documents each step of reasoning for transparency
Ticket priority determination	Systematically assesses impact, urgency, and SLA considerations
Support Ticket Chain of Thought Example

This example demonstrates using CoT to systematically analyze a customer support ticket to extract detailed information and make reasoned judgments about the issue.


Prompt:


Analyze the following customer support ticket. First, let's think step by step to understand the problem, and then provide a structured JSON output.

Ticket:
## Support Ticket ##

Ticket ID: TSK-2024-00123
Customer Name: Jane Doe
Customer Email: jane.doe@example.com
Customer ID: CUST-78910
Date Submitted: 2024-03-15 10:30 AM UTC
Product/Service: SuperWidget Pro
Subject: Cannot log in to my account

Issue Description:
I've been trying to log into my SuperWidget Pro account for the past 3 hours with no success. I keep getting an "Authentication Error (Code: 503)" message. I tried resetting my password, but I'm not receiving the reset email. I need urgent access to my project files for a client meeting this afternoon. My username is janedoe_widgets.
Why This Works

CoT prompting works effectively for support ticket analysis because:

It breaks down the complex task of ticket analysis into discrete, manageable steps
Each step focuses on a specific aspect of the analysis (customer details, core problem, severity, categorization, next actions)
The systematic approach ensures thorough consideration of all relevant information
The explicit reasoning reveals how urgency and categorization decisions are made
The step-by-step process mimics the diagnostic thinking of experienced support agents
The final structured output benefits from the comprehensive analysis that preceded it
The approach is particularly valuable for tickets that require nuanced analysis, urgency assessment based on business impact, or where multiple systems may be involved in the resolution.

Tips

Structured prompting: For consistent results, consider outlining specific steps you want the model to follow
Reasoning transparency: CoT provides auditability of decision-making, which is valuable for training and quality assurance
Token considerations: This approach generates more tokens than direct extraction methods
Temperature setting: Use lower temperature (≤0.3) for more consistent reasoning patterns
Hybrid approach: Combine with few shot examples of reasoning patterns for organization-specific analysis standards
Guided CoT & Self Consistency

Guided CoT provides a structured outline of reasoning steps for the model to follow. Rather than letting the model determine its own reasoning path, you explicitly define the analytical framework.


Self-Consistency replaces standard decoding in CoT with a sample-and-majority-vote strategy: the same CoT prompt is run multiple times with a higher temperature, the answer from each chain is extracted, then the most common answer is returned as the final result.

When to use

USE CASE	WHY IT WORKS
Support ticket categorization with complex business rules	Guided CoT ensures consistent application of classification criteria
SLA breach determination with multiple factors	Self-Consistency reduces calculation errors in deadline computations
Risk assessment of customer issues	Multiple reasoning paths help identify edge cases in potential impact analysis
Customer sentiment analysis in ambiguous situations	Consensus across multiple paths provides more reliable interpretation
Root cause analysis for technical issues	Guided steps ensure thorough investigation across all system components
Draft response generation for sensitive issues	Self-Consistency helps avoid inappropriate or inadequate responses
Support Ticket Guided CoT Example

This example demonstrates using Guided CoT to systematically analyze a support ticket following a specific analytical framework.


Prompt:


Analyze the following support ticket using these specific steps:

Step 1: Extract and list all customer identification information.
Step 2: Identify the primary issue and any secondary issues mentioned.
Step 3: Note any error codes or specific system behaviors reported.
Step 4: Determine urgency based on: (a) customer's stated timeframe, (b) business impact, (c) system availability.
Step 5: Classify the issue using our taxonomy (Technical, Billing, Account, or Feature Request).
Step 6: Recommend next actions for both internal team and customer communication.
Step 7: Generate a structured JSON output with all findings.

Ticket:
## Support Ticket ##

Ticket ID: TSK-2024-00123
Customer Name: Jane Doe
Customer Email: jane.doe@example.com
Customer ID: CUST-78910
Date Submitted: 2024-03-15 10:30 AM UTC
Product/Service: SuperWidget Pro
Subject: Cannot log in to my account

Issue Description:
I've been trying to log into my SuperWidget Pro account for the past 3 hours with no success. I keep getting an "Authentication Error (Code: 503)" message. I tried resetting my password, but I'm not receiving the reset email. I need urgent access to my project files for a client meeting this afternoon. My username is janedoe_widgets.
Support Ticket Self-Consistency Example

This conceptual example illustrates how Self-Consistency could be applied to support ticket categorization to reduce errors and increase reliability.


Prompt:


SYSTEM: You're a support ticket analyst using Self-Consistency to categorize tickets.
For this implementation, we'll run the same analysis with different temperatures to generate multiple categorizations, then identify the most common result.

USER: Run the following Chain of Thought prompt 5 times with temperature=0.7 to classify this support ticket:

Ticket:
## Support Ticket ##

Ticket ID: TSK-2024-00123
Customer Name: Jane Doe
Customer Email: jane.doe@example.com
Customer ID: CUST-78910
Date Submitted: 2024-03-15 10:30 AM UTC
Product/Service: SuperWidget Pro
Subject: Cannot log in to my account

Issue Description:
I've been trying to log into my SuperWidget Pro account for the past 3 hours with no success. I keep getting an "Authentication Error (Code: 503)" message. I tried resetting my password, but I'm not receiving the reset email. I need urgent access to my project files for a client meeting this afternoon. My username is janedoe_widgets.
Why These Approaches Work

Guided CoT works effectively for support ticket analysis because:

It ensures consistent application of organizational standards and categorization rules
The predefined steps guarantee comprehensive analysis of all important aspects
It makes the reasoning process transparent and auditable
The framework can encode specific business priorities or compliance requirements
It provides a quality control mechanism to prevent analysis gaps

Self-Consistency improves support ticket processing accuracy because:

Multiple reasoning paths help catch rare categorization or priority assessment errors
It provides increased confidence for critical decision points
When classifications disagree, it flags potentially ambiguous tickets for human review
It helps identify edge cases that might fall between standard categories
The consensus mechanism reduces the impact of occasional reasoning failures
Implementation Considerations

Guided CoT: Can be implemented with a single prompt by providing the structured step-by-step framework.
Self-Consistency: Requires multiple model calls (typically 5-20) with the same input but different temperature settings.
Hybrid approach: For mission-critical tickets, consider combining both: use Guided CoT to ensure structured analysis, then apply Self-Consistency to verify the results.
Resource optimization: Reserve Self-Consistency for high-priority or complex tickets where the additional compute cost is justified by the need for accuracy.
Confidence scoring: Track agreement percentage across Self-Consistency runs to flag tickets that might need human review.
ReAct (Reasoning and Acting)

ReAct (Reasoning and Acting) is a prompt pattern that instructs an LLM to generate two interleaved streams:

Thought / reasoning trace - natural-language reflection on the current state
Action - a structured command that an external tool executes (e.g., Search[query], Calculator[expression], or Call_API[args]) followed by the tool's observation
Because the model can observe the tool's response and continue thinking, it forms a closed feedback loop. The model assesses the situation, takes an action to gather information, processes the results, and repeats if necessary.

When to use

USE CASE	WHY REACT WORKS
Support ticket triage requiring contextual knowledge	Enables lookup of error codes, known issues, and solutions
Ticket analysis needing real-time status checks	Can verify current system status and outage information
SLA calculation and breach determination	Performs precise time calculations with Python execution
Customer history-enriched responses	Retrieves customer context from knowledge bases or documentation
Technical troubleshooting with diagnostic tools	Runs diagnostic scripts and interprets results
Product-specific error resolution	Searches documentation and knowledge bases for specific error codes
Support Ticket ReAct Example

This example demonstrates how ReAct can be used to analyze a support ticket by accessing external information and performing calculations.


Prompt:


SYSTEM: You are a support ticket analyst with the ability to think step-by-step and use tools to assist your analysis.
Available tools:
- SearchKnowledgeBase[query]: Searches the internal knowledge base for information.
- CalculateTimeDifference[start_time, end_time, time_zone]: Calculates the difference between two times.
- CheckSLA[ticket_id, issue_type]: Checks the SLA for a given ticket and issue type.

USER: Analyze this support ticket. Find any relevant information about the error code and assess whether there's an SLA breach. Provide your analysis as JSON.

Ticket:
## Support Ticket ##

Ticket ID: TSK-2024-00456
Customer Name: Michael Chen
Customer Email: michael.c@enterprise.com
Customer ID: CUST-92175
Date Submitted: 2024-03-15 15:45 PM UTC
Product/Service: SuperWidget Pro (Enterprise Plan)
Subject: Database sync failure with error DBS-4077

Issue Description:
Our production instance stopped syncing with our backup database at approximately 13:00 UTC today. The error console shows "Connection Failure: DBS-4077". According to our Enterprise SLA, sync issues should be resolved within 3 hours. This is affecting our reporting capabilities but not blocking customer transactions.
Why This Works

ReAct is effective for support ticket analysis in this scenario because:

It enriches the ticket analysis with external knowledge about the specific error code
The external search provides context on the nature of the issue (network connectivity) that wasn't explicitly stated in the ticket
It identifies potential causes and recommended troubleshooting steps from documentation
The step-by-step reasoning process carefully evaluates the SLA situation by calculating elapsed time
The model can make a more informed assessment of urgency and escalation requirements based on gathered information
The resulting analysis combines ticket information with external knowledge to create a comprehensive assessment
This approach is particularly valuable for support teams dealing with specialized systems where specific error codes may require looking up technical documentation, and where SLA compliance is critical to monitor.

Implementation Tips

Clear format specification: Define the expected Thought/Action/Observation pattern explicitly in the system prompt
Tool selection: Provide only the most relevant tools; too many options can confuse the model
Input structuring: Pre-process tickets to highlight key fields like timestamps, error codes, and SLA requirements
Error handling: Implement robust error handling for tool calls, as search results may be inconsistent
Observation management: For lengthy search results or complex data, summarize observations to keep them focused
Connection to knowledge bases: Consider connecting to internal knowledge bases rather than public search for proprietary systems
Security considerations: Ensure sensitive customer information isn't exposed in external tool calls
Output standardization: Format final answers as structured data (JSON) for integration with ticket management systems
Chain of Verification (CoVe)

Chain of Verification (CoVe) prompting turns the model into its own fact-checker. It follows a four-phase process: first writing a draft analysis, then planning targeted verification questions, answering those questions independently to avoid bias, and finally producing a revised, "verified" response. This technique can reduce error rates significantly across knowledge-heavy tasks while adding only one extra round-trip latency.

When to use

USE CASE	WHY COVE WORKS
Support ticket categorization auditing	Verifies proper categorization through targeted questions
SLA calculation verification	Double-checks time calculations and policy interpretation
Technical troubleshooting validation	Confirms logical connections between symptoms and causes
Customer response quality assurance	Ensures completeness and accuracy of draft responses
Incident impact assessment	Validates estimates of business impact through specific questions
Error code interpretation	Cross-checks error code explanations against known documentation
Support Ticket Chain of Verification Example

This example demonstrates applying CoVe to analyze a customer support ticket, ensuring accuracy through self-verification.


Prompt:


## Phase 1: Draft Analysis
USER: Analyze this support ticket and provide a complete assessment as JSON:

Ticket:
## Support Ticket ##

Ticket ID: TSK-2024-00123
Customer Name: Jane Doe
Customer Email: jane.doe@example.com
Customer ID: CUST-78910
Date Submitted: 2024-03-15 10:30 AM UTC
Product/Service: SuperWidget Pro
Subject: Cannot log in to my account

Issue Description:
I've been trying to log into my SuperWidget Pro account for the past 3 hours with no success. I keep getting an "Authentication Error (Code: 503)" message. I tried resetting my password, but I'm not receiving the reset email. I need urgent access to my project files for a client meeting this afternoon. My username is janedoe_widgets.

ASSISTANT (Draft):
{
"ticket_analysis": {
  "ticket_id": "TSK-2024-00123",
  "category": "Account Issue",
  "sub_category": "Login Problem",
  "urgency": "High",
  "impact": "Customer cannot access project files needed for client meeting",
  "error_codes": ["503"],
  "root_cause": "Password reset system failure",
  "recommended_action": "Reset password manually and investigate email delivery system"
}
}

## Phase 2: Verification Planning
ASSISTANT: To verify my analysis, I should check:
1. Is "Account Issue" the correct category, or should this be "Technical Issue"?
2. Does error code 503 relate to authentication specifically, or is it a general server error?
3. Is the root cause definitely a password reset system failure, or could it be authentication system failure?
4. Have I correctly assessed the urgency based on the timeline mentioned?
5. Is my recommended action complete and appropriate?

## Phase 3: Answer Verification Questions
ASSISTANT:
1. Reviewing the ticket, this appears to be a "Technical Issue" rather than "Account Issue" since it involves specific error codes and system functionality failures.
2. Error 503 is specifically described as an "Authentication Error" in the ticket, indicating it relates to the authentication system specifically.
3. The root cause is not definitively password reset system failure. There are two issues: authentication failure AND password reset emails not being received. The root cause could be either system or both.
4. The urgency is correctly assessed as "High" given the customer needs access for a client meeting "this afternoon."
5. The recommended action addresses the password reset but doesn't provide immediate access to files, which should be prioritized given the urgent meeting.

## Phase 4: Verified Analysis
USER: Based on your verification, provide a corrected analysis.

ASSISTANT:
{
"ticket_analysis": {
  "ticket_id": "TSK-2024-00123",
  "customer_info": {
    "name": "Jane Doe",
    "email": "jane.doe@example.com",
    "customer_id": "CUST-78910",
    "username": "janedoe_widgets"
  },
  "issue_details": {
    "category": "Technical Issue",
    "sub_category": "Authentication",
    "urgency": "High",
    "impact": "Customer cannot access project files needed for client meeting this afternoon",
    "error_codes": ["Authentication Error (503)"],
    "reported_symptoms": [
      "Cannot log into account",
      "Not receiving password reset emails"
    ]
  },
  "possible_causes": [
    "Authentication system failure",
    "Email delivery system issues",
    "Account flag requiring administrative intervention"
  ],
  "recommended_actions": [
    "Immediate: Provide temporary alternative access to project files",
    "Short-term: Manual password reset by admin",
    "Investigation: Check authentication system for Error 503",
    "Investigation: Verify email delivery system functionality"
  ],
  "response_priority": "Immediate - resolve before customer's afternoon meeting"
}
}
Why This Works

CoVe improves support ticket analysis accuracy because:

It creates space for the model to reconsider its initial categorization and assessment
The verification questions target specific aspects that might have errors or oversights
Answering each question independently reduces confirmation bias from the initial draft
The final analysis incorporates corrections identified during verification
The process mimics the quality control checkpoint that experienced support agents apply
Specific potential causes and recommended actions are better differentiated in the revised output
The approach is particularly valuable for tickets where accurate categorization affects routing, prioritization, and resolution approach. It reduces the likelihood of tickets being misrouted or incorrectly prioritized due to initial analysis errors.

Implementation Considerations

Process automation: CoVe can be implemented as a pipeline with distinct prompts for each phase
Selective application: Apply to high-priority tickets or those with ambiguous categorization to justify the additional processing time
Verification focus: Customize verification questions based on your organization's most common analysis errors
Efficiency optimization: Pre-define verification question templates for different ticket types
Integration points: Consider implementing as a quality assurance step before ticket routing or customer response generation
Auditing value: The verification questions and answers provide valuable transparency for training and process improvement
Chain of Density (CoD)

Chain of Density (CoD) is an iterative summarization technique that begins with a deliberately entity-sparse draft and progressively adds key entities while maintaining a fixed length. In each round, the model identifies 1-3 new entities it hasn't mentioned, then rewrites the summary: compressing existing text to make room for them. After several iterations, the summary achieves a higher entity-per-token density, reducing lead bias and often matching or exceeding human summaries in informativeness.

When to use

USE CASE	WHY COD WORKS
Support ticket executive summaries	Creates highly informative briefs within strict length limits
Agent handover notes	Ensures all critical details are captured in a concise format
Knowledge base entry creation	Progressively incorporates technical details without increasing length
Customer communication summaries	Balances completeness with brevity for customer record notes
SLA/escalation notifications	Packs essential details into notification character limits
Support team daily digests	Summarizes multiple tickets with key details for management review
Support Ticket Chain of Density Example

This example demonstrates using CoD to create progressively more information-dense summaries of a support ticket for different business purposes.


Prompt:


SYSTEM: You are a detail-oriented support ticket summarizer.

USER: Support Ticket:
## Support Ticket ##

Ticket ID: TSK-2024-00123
Customer Name: Jane Doe
Customer Email: jane.doe@example.com
Customer ID: CUST-78910
Date Submitted: 2024-03-15 10:30 AM UTC
Product/Service: SuperWidget Pro
Subject: Cannot log in to my account

Issue Description:
I've been trying to log into my SuperWidget Pro account for the past 3 hours with no success. I keep getting an "Authentication Error (Code: 503)" message. I tried resetting my password, but I'm not receiving the reset email. I need urgent access to my project files for a client meeting this afternoon. My username is janedoe_widgets.

Task: Produce an increasingly dense summary of this ticket in **exactly 25±3 words**.
Run the following two-step loop **4 times**:
1. MissingEntities - List 1-2 NEW, salient entities (semicolon-separated) NOT yet in the summary.
2. DenserSummary - Rewrite the previous summary to include ALL prior entities PLUS the new ones, WITHOUT changing the word count limit.

Output as JSON array.
Why This Works

CoD is effective for support ticket summaries because:

It creates progressively more informative summaries while maintaining a consistent, manageable length
Each iteration deliberately adds key entities that were missing from previous versions
The process forces prioritization of the most important information elements
It ensures critical details (customer name, ticket ID, error code) are captured despite length constraints
The approach mitigates "lead bias" by considering the entire ticket, not just the opening lines
The resulting summaries are both concise and entity-rich, making them ideal for quick reviews
This technique is particularly valuable for creating ticket summaries that will be viewed in space-constrained interfaces such as dashboards, notifications, or mobile views, where maximum information density is essential.

Implementation Considerations

Word count customization: Adjust the target word count based on your specific use case (e.g., Slack notifications, email subjects)
Entity priorities: Customize the types of entities emphasized based on business needs (e.g., prioritize error codes for technical teams, SLAs for management)
Round optimization: For most support tickets, 3-5 rounds achieves optimal density; more can lead to overly compressed language
Use case adaptation: Create different CoD configurations for different outputs (e.g., shorter for notifications, longer for knowledge base entries)
Integration points: Implement at summary generation points in your ticket workflow (e.g., ticket creation, escalation, resolution)
Multi-granular outputs: Store all iterations to offer different summary densities for different consumers (e.g., tier 1 vs. management)