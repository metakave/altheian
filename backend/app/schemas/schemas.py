from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime

# Outlet Schemas
class OutletBase(BaseModel):
    name: str
    slug: str
    domain: str
    default_language: str = "bn"
    is_active: bool = True

class OutletResponse(OutletBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

# Article Schemas
class ArticleBase(BaseModel):
    title: str
    original_url: str
    author: Optional[str] = None
    published_at: Optional[datetime] = None
    article_type: str = "news"
    language: str = "bn"

class ArticleResponse(ArticleBase):
    id: int
    outlet_id: Optional[int] = None
    outlet: Optional[OutletResponse] = None
    summary: Optional[str] = None
    scraped_at: datetime

    class Config:
        from_attributes = True

# Topic Article Association Schemas
class TopicArticleResponse(BaseModel):
    id: int
    article_id: int
    article: Optional[ArticleResponse] = None
    emphasis_en: Optional[str] = None
    emphasis_bn: Optional[str] = None
    framing_analysis_en: Optional[str] = None
    framing_analysis_bn: Optional[str] = None
    tone: str = "neutral"
    tendency: str = "analytical"
    tendency_reasoning_en: Optional[str] = None
    tendency_reasoning_bn: Optional[str] = None
    confidence_level: str = "medium"
    reported_claims: List[Any] = []
    quoted_entities: List[Any] = []
    relied_on_official_statements: bool = False
    included_independent_voices: List[Any] = []
    quotes_featured: List[Any] = []
    omissions: List[Any] = []

    class Config:
        from_attributes = True

# Detailed Evidence Box item
class EvidenceItem(BaseModel):
    en: str
    bn: str

class EvidenceBox(BaseModel):
    known: List[EvidenceItem] = []
    claimed: List[EvidenceItem] = []
    unclear: List[EvidenceItem] = []

# Discrepancy item
class CompetingClaim(BaseModel):
    outlet: str
    claim: str

class DiscrepancyItem(BaseModel):
    title_en: str
    title_bn: str
    description_en: str
    description_bn: str
    is_unresolved: bool = True
    unresolved_reasoning_en: Optional[str] = None
    unresolved_reasoning_bn: Optional[str] = None
    competing_claims: List[CompetingClaim] = []

# Coverage Gap item
class CoverageGapItem(BaseModel):
    gap_en: str
    gap_bn: str
    category: str = "scrutiny"

# Missing Voice item (Section 9.C)
class MissingVoiceItem(BaseModel):
    voice_category: str # workers, students, minorities, women, local_residents, opposition, independent_experts, rights_groups, environmental_specialists
    description_en: str
    description_bn: str
    significance: Optional[str] = None

# Public-Interest & Accountability Questions (Section 5, 9.E, 10)
class PublicInterestQuestion(BaseModel):
    question_en: str
    question_bn: str
    target_institution: Optional[str] = None
    rationale_en: Optional[str] = None
    rationale_bn: Optional[str] = None

# Timeline item
class TimelineItem(BaseModel):
    time: str
    outlet: str
    headline: str
    tone: Optional[str] = None

# Topic Schemas
class LeaningMeter(BaseModel):
    label: str  # left | center | right
    score: float  # -1 (left) .. +1 (right)
    sample_size: int = 0
    blind_spot: Optional[str] = None  # "left" | "right" | None: side with no coverage

class TopicBase(BaseModel):
    slug: str
    category: str = "politics"
    neutral_headline_en: str
    neutral_headline_bn: str
    neutral_summary_en: str
    neutral_summary_bn: str

class TopicResponse(TopicBase):
    id: int
    status: str
    evidence_box: Dict[str, Any]
    discrepancies: List[Dict[str, Any]]
    coverage_gaps: List[Dict[str, Any]]
    missing_voices: List[Dict[str, Any]] = []
    public_interest_questions: List[Dict[str, Any]] = []
    timeline: List[Dict[str, Any]]
    is_featured: bool
    view_count: int
    published_at: Optional[datetime] = None
    created_at: datetime
    updated_at: datetime
    articles: List[TopicArticleResponse] = []
    leaning: Optional[LeaningMeter] = None

    class Config:
        from_attributes = True

class TopicListCard(TopicBase):
    id: int
    status: str
    is_featured: bool
    view_count: int
    published_at: Optional[datetime] = None
    source_count: int = 0
    discrepancy_count: int = 0
    outlets: List[str] = []
    leaning: Optional[LeaningMeter] = None

    class Config:
        from_attributes = True
