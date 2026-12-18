CREATE TABLE IF NOT EXISTS statistics_analysis (
  client_name String,
  book_name String,
  author_name String,
  current_status LowCardinality(String),
  duration_days UInt32,
  registered_for UInt32
)
ENGINE = MergeTree
ORDER BY (registered_for, client_name);
