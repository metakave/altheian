from datetime import datetime
from sqlalchemy import (
    Column, Integer, BigInteger, String, Text, Boolean, 
    DateTime, ForeignKey, JSON
)
from sqlalchemy.orm import relationship
from app.db.database import Base

class Outlet(Base):
    __tablename__ = "outlets"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), unique=True, nullable=False, index=True)
    slug = Column(String(120), unique=True, nullable=False, index=True)
    domain = Column(String(200), nullable=False, index=True)
    default_language = Column(String(10), default="bn")
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    articles = relationship("Article", back_populates="outlet", cascade="all, delete-orphan")

class Article(Base):
    __tablename__ = "articles"

    id = Column(BigInteger, primary_key=True, index=True)
    outlet_id = Column(Integer, ForeignKey("outlets.id", ondelete="CASCADE"), nullable=True, index=True)
    url_hash = Column(String(64), unique=True, nullable=False, index=True) # SHA-256
    original_url = Column(Text, nullable=False)
    title = Column(Text, nullable=False)
    author = Column(String(200), nullable=True)
    published_at = Column(DateTime, nullable=True, index=True)
    scraped_at = Column(DateTime, default=datetime.utcnow)
    content_text = Column(Text, nullable=False)
    summary = Column(Text, nullable=True)
    article_type = Column(String(50), default="news") # news, opinion, editorial, agency
    language = Column(String(10), default="bn")
    metadata_json = Column(JSON, default=dict)

    outlet = relationship("Outlet", back_populates="articles")
    topic_associations = relationship("TopicArticle", back_populates="article", cascade="all, delete-orphan")

class Topic(Base):
    __tablename__ = "topics"

    id = Column(BigInteger, primary_key=True, index=True)
    slug = Column(String(255), unique=True, nullable=False, index=True)
    status = Column(String(30), default="published", index=True) # draft, ai_ready, published, archived
    category = Column(String(60), default="politics", index=True)
    
    # Bilingual headlines & summaries
    neutral_headline_en = Column(Text, nullable=False)
    neutral_headline_bn = Column(Text, nullable=False)
    neutral_summary_en = Column(Text, nullable=False)
    neutral_summary_bn = Column(Text, nullable=False)
    
    # AI Evidence Box: { known: [], claimed: [], unclear: [] }
    evidence_box = Column(JSON, default=dict)
    
    # Discrepancies Matrix: [ { title_en, title_bn, description_en, description_bn, is_unresolved, unresolved_reasoning_en, unresolved_reasoning_bn, competing_claims: [...] } ]
    discrepancies = Column(JSON, default=list)
    
    # Coverage Gaps: [ { gap_en, gap_bn, category } ]
    coverage_gaps = Column(JSON, default=list)

    # Missing Voices (Section 9.C): [ { voice_category, description_en, description_bn, significance } ]
    missing_voices = Column(JSON, default=list)

    # Public-Interest & Accountability Questions (Section 5, 9.E, 10): [ { question_en, question_bn, target_institution, rationale_en, rationale_bn } ]
    public_interest_questions = Column(JSON, default=list)
    
    # Timeline of coverage across outlets
    timeline = Column(JSON, default=list)
    
    # Status & metadata
    is_featured = Column(Boolean, default=False, index=True)
    view_count = Column(BigInteger, default=0)
    first_reported_at = Column(DateTime, nullable=True)
    published_at = Column(DateTime, default=datetime.utcnow, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    articles = relationship("TopicArticle", back_populates="topic", cascade="all, delete-orphan")

class TopicArticle(Base):
    __tablename__ = "topic_articles"

    id = Column(BigInteger, primary_key=True, index=True)
    topic_id = Column(BigInteger, ForeignKey("topics.id", ondelete="CASCADE"), nullable=False, index=True)
    article_id = Column(BigInteger, ForeignKey("articles.id", ondelete="CASCADE"), nullable=False, index=True)
    
    # Analytical framing classification
    emphasis_en = Column(Text, nullable=True) # What the source emphasized
    emphasis_bn = Column(Text, nullable=True)
    framing_analysis_en = Column(Text, nullable=True)
    framing_analysis_bn = Column(Text, nullable=True)
    tone = Column(String(50), default="neutral") # neutral, positive, negative, celebratory, alarmist, analytical
    tendency = Column(String(60), default="analytical") # left-leaning, centre-left, centrist, centre-right, right-leaning, government-friendly, opposition-friendly, state-aligned, corporate-interest aligned, religious-political, nationalist, sensationalist, analytical, investigative, official-source-heavy, unclear
    tendency_reasoning_en = Column(Text, nullable=True) # Concrete justification for leaning
    tendency_reasoning_bn = Column(Text, nullable=True)
    confidence_level = Column(String(30), default="medium") # high, medium, low, insufficient_evidence
    
    reported_claims = Column(JSON, default=list) # Claims reported by this source
    quoted_entities = Column(JSON, default=list) # Specific officials/people quoted
    relied_on_official_statements = Column(Boolean, default=False) # Whether report relied mainly on official communiques
    included_independent_voices = Column(JSON, default=list) # Whether independent experts, opposition, or citizens were heard
    quotes_featured = Column(JSON, default=list)
    omissions = Column(JSON, default=list)
    created_at = Column(DateTime, default=datetime.utcnow)

    topic = relationship("Topic", back_populates="articles")
    article = relationship("Article", back_populates="topic_associations")
