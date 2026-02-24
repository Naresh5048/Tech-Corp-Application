from langchain_ollama import OllamaLLM, OllamaEmbeddings
from langchain_community.vectorstores import Chroma
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_core.output_parsers import StrOutputParser

# Configuration
CHROMA_PATH = "chroma_db"
MODEL_NAME = "qwen2:0.5b"

def format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)

class RAGAgent:
    def __init__(self):
        # 1. Setup LLM
        self.llm = OllamaLLM(model=MODEL_NAME)

        # 2. Setup Vector Store & Retriever
        self.embeddings = OllamaEmbeddings(model=MODEL_NAME)
        self.vector_store = Chroma(persist_directory=CHROMA_PATH, embedding_function=self.embeddings)
        self.retriever = self.vector_store.as_retriever(search_kwargs={"k": 3})

        # 3. Define System Prompt
        template = """You are a helpful AI assistant for TECH-CORP employees. 
Your role is to answer questions about company policies, leave limits, and other internal data. 
Use the following retrieved context to answer the user's question. 
If you don't know the answer, just say that you don't know, don't try to make up an answer. 
Always be professional and helpful.

Context:
{context}

Question:
{question}

Answer:"""
        self.prompt = ChatPromptTemplate.from_template(template)

        # 4. Create LCEL Chain
        self.chain = (
            {"context": self.retriever | format_docs, "question": RunnablePassthrough()}
            | self.prompt
            | self.llm
            | StrOutputParser()
        )

    def invoke(self, inputs):
        # Compatibility with main.py: expects {"input": "..."} returns {"answer": "..."}
        question = inputs.get("input")
        answer = self.chain.invoke(question)
        return {"answer": answer}

def get_agent():
    return RAGAgent()

if __name__ == "__main__":
    # Test the agent
    agent = get_agent()
    response = agent.invoke({"input": "What is the annual leave limit at TECH-CORP?"})
    print(f"Assistant: {response['answer']}")
